import React, { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

export interface ImageBounds {
  x: number
  y: number
  width: number
  height: number
}

interface FlickeringGridProps extends React.HTMLAttributes<HTMLDivElement> {
  squareSize?: number
  gridGap?: number
  flickerChance?: number
  color?: string
  width?: number
  height?: number
  className?: string
  maxOpacity?: number
  /** URL de uma imagem (ex.: logo PNG com transparência) que define o padrão exibido */
  imageSrc?: string
  /** Fração do grid ocupada pela imagem (0–1). Padrão 0.8 */
  imageScale?: number
  /** Alinhamento horizontal da imagem no grid. Padrão "center" */
  imageAlign?: "left" | "center" | "right"
  /** Deslocamento extra da imagem, em células (x, y) */
  imageOffset?: { x?: number; y?: number }
  /** Recebe a caixa (em px, relativa ao grid) onde a imagem foi desenhada */
  onImageBounds?: (bounds: ImageBounds) => void
  /** Limiar (0–1) de "presença" do pixel para contar como parte do logo. Padrão 0.5 */
  imageThreshold?: number
  /** Usar luminância em vez de alpha (para imagens sem transparência) */
  useLuminance?: boolean
  /** Inverte a máscara (pixels escuros viram o logo) */
  invertImage?: boolean
  /** Opacidade mínima das células do logo, relativa a maxOpacity. Padrão 0.6 */
  logoMinOpacity?: number
  /** Opacidade máxima das células fora do logo, relativa a maxOpacity. Padrão 0.25 */
  backgroundOpacity?: number
  /** Quadros por segundo da animação. O piscar não precisa de 60fps. Padrão 5 */
  fps?: number
  /** Teto do devicePixelRatio em escalas fracionadas (nas inteiras renderiza em 1x). Padrão 2 */
  maxDpr?: number
}

// Um único triângulo que cobre o canvas inteiro, sem buffers de vértices
const VERTEX_SHADER = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`

// Nenhum estado por célula: a opacidade é um hash de (célula, época). Cada célula
// avança de época no seu próprio ritmo, em média uChance vezes por segundo.
const FRAGMENT_SHADER = `#version 300 es
precision highp float;
precision highp int;

uniform float uHeight;    // altura do canvas, em pixels físicos
uniform float uStep;      // célula (quadrado + espaço), em pixels físicos
uniform float uSize;      // lado do quadrado, em pixels físicos
uniform float uTime;
uniform float uChance;
uniform vec3 uColor;
uniform vec2 uBackground; // opacidade (mín, máx) fora do logo
uniform vec2 uLogo;       // opacidade (mín, máx) dentro do logo
uniform sampler2D uMask;  // 1 texel por célula

out vec4 outColor;

// PCG3D (Jarzynski & Olano, 2020), normalizado para 0-1
vec3 hash(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return vec3(v) / 4294967296.0;
}

void main() {
  vec2 pos = vec2(gl_FragCoord.x, uHeight - gl_FragCoord.y);
  vec2 cell = floor((pos + 0.5) / uStep);
  vec2 local = pos - cell * uStep;

  // Fração do pixel coberta pelo quadrado: suaviza as bordas com DPR fracionário
  vec2 cover = clamp(min(local + 0.5, uSize) - max(local - 0.5, 0.0), 0.0, 1.0);
  float coverage = cover.x * cover.y;
  if (coverage <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  uvec2 id = uvec2(cell);
  vec3 seed = hash(uvec3(id, 0u));
  float epoch = floor(uTime * uChance * (0.5 + seed.x) + seed.y);
  float random = hash(uvec3(id, 1u + uint(epoch))).x;

  vec2 range = texelFetch(uMask, ivec2(cell), 0).r > 0.5 ? uLogo : uBackground;
  float alpha = mix(range.x, range.y, random) * coverage;
  outColor = vec4(uColor * alpha, alpha); // alpha pré-multiplicado
}`

interface GridStyle {
  squareSize: number
  gridGap: number
  flickerChance: number
  color: [number, number, number]
  background: [number, number]
  logo: [number, number]
}

interface GridMask {
  cols: number
  rows: number
  /** 255 = célula do logo, por linha */
  data: Uint8Array
}

const UNIFORMS = [
  "uHeight", "uStep", "uSize", "uTime", "uChance", "uColor", "uBackground", "uLogo",
] as const

/** Renderizador WebGL2 do grid. Retorna null se o navegador não suportar WebGL2. */
function createGridRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  })
  if (!gl) return null

  let program: WebGLProgram | null = null
  let texture: WebGLTexture | null = null
  let vao: WebGLVertexArrayObject | null = null
  let uniforms = {} as Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>
  // Guardados para refazer tudo se o contexto for perdido e restaurado
  let style: GridStyle | null = null
  let mask: GridMask | null = null
  let dpr = 1
  let time = 0

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    return shader
  }

  const uploadMask = () => {
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1)
    // Sem logo: 1 texel zerado (texelFetch fora dos limites também não retorna logo)
    gl.texImage2D(
      gl.TEXTURE_2D, 0, gl.R8, mask?.cols ?? 1, mask?.rows ?? 1, 0,
      gl.RED, gl.UNSIGNED_BYTE, mask?.data ?? new Uint8Array(1)
    )
  }

  const applyUniforms = () => {
    if (!style) return
    gl.uniform1f(uniforms.uHeight, canvas.height)
    gl.uniform1f(uniforms.uStep, (style.squareSize + style.gridGap) * dpr)
    gl.uniform1f(uniforms.uSize, style.squareSize * dpr)
    gl.uniform1f(uniforms.uChance, style.flickerChance)
    gl.uniform3fv(uniforms.uColor, style.color)
    gl.uniform2fv(uniforms.uBackground, style.background)
    gl.uniform2fv(uniforms.uLogo, style.logo)
  }

  const init = () => {
    if (gl.isContextLost()) return
    program = gl.createProgram()!
    const shaders = [compile(gl.VERTEX_SHADER, VERTEX_SHADER), compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER)]
    shaders.forEach((shader) => gl.attachShader(program!, shader))
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) {
      console.error(
        "FlickeringGrid: falha nos shaders",
        gl.getProgramInfoLog(program),
        ...shaders.map((shader) => gl.getShaderInfoLog(shader))
      )
    }
    shaders.forEach((shader) => gl.deleteShader(shader))

    // Só há um programa, uma textura e um VAO: ficam vinculados o tempo todo
    gl.useProgram(program)
    uniforms = Object.fromEntries(
      UNIFORMS.map((name) => [name, gl.getUniformLocation(program!, name)])
    ) as typeof uniforms
    vao = gl.createVertexArray()
    gl.bindVertexArray(vao)
    texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    // NEAREST: sem mipmaps, o filtro padrão deixaria a textura incompleta
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
    uploadMask()
    applyUniforms()
  }

  const draw = () => {
    if (!style || gl.isContextLost()) return
    gl.uniform1f(uniforms.uTime, time)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  const onLost = (event: Event) => event.preventDefault() // permite a restauração
  const onRestored = () => {
    init()
    gl.viewport(0, 0, canvas.width, canvas.height)
    draw()
  }
  canvas.addEventListener("webglcontextlost", onLost)
  canvas.addEventListener("webglcontextrestored", onRestored)
  init()

  return {
    setStyle(next: GridStyle) {
      style = next
      applyUniforms()
      draw()
    },
    setMask(next: GridMask | null) {
      mask = next
      uploadMask()
      draw()
    },
    resize(width: number, height: number, nextDpr: number) {
      dpr = nextDpr
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      gl.viewport(0, 0, canvas.width, canvas.height)
      applyUniforms()
      draw() // redimensionar limpa o canvas: redesenha já
    },
    advance(seconds: number) {
      time += seconds
      draw()
    },
    destroy() {
      canvas.removeEventListener("webglcontextlost", onLost)
      canvas.removeEventListener("webglcontextrestored", onRestored)
      gl.deleteProgram(program)
      gl.deleteTexture(texture)
      gl.deleteVertexArray(vao)
    },
  }
}

/** Converte qualquer cor CSS em RGB (0–1) */
function parseColor(color: string): [number, number, number] {
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = 1
  const ctx = canvas.getContext("2d")
  if (!ctx) return [0, 0, 0]
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  return [r / 255, g / 255, b / 255]
}

export const FlickeringGrid: React.FC<FlickeringGridProps> = ({
  squareSize = 4,
  gridGap = 6,
  flickerChance = 0.3,
  color = "rgb(0, 0, 0)",
  width,
  height,
  className,
  maxOpacity = 0.3,
  imageSrc,
  imageScale = 0.8,
  imageAlign = "center",
  imageOffset,
  onImageBounds,
  imageThreshold = 0.5,
  useLuminance = false,
  invertImage = false,
  logoMinOpacity = 0.6,
  backgroundOpacity = 0.25,
  fps = 5,
  maxDpr = 2,
  ...props
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const rendererRef = useRef<ReturnType<typeof createGridRenderer>>(null)
  const [isInView, setIsInView] = useState(false)
  const [measured, setMeasured] = useState({ width: 0, height: 0 })
  const [image, setImage] = useState<HTMLImageElement | null>(null)

  const gridWidth = width || measured.width
  const gridHeight = height || measured.height
  const offsetX = imageOffset?.x ?? 0
  const offsetY = imageOffset?.y ?? 0

  // Ref para não refazer a máscara quando o pai passar uma nova função a cada render
  const onImageBoundsRef = useRef(onImageBounds)
  useEffect(() => {
    onImageBoundsRef.current = onImageBounds
  }, [onImageBounds])

  useEffect(() => {
    setImage(null)
    if (!imageSrc) return
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => setImage(img)
    img.src = imageSrc
    return () => {
      img.onload = null
    }
  }, [imageSrc])

  // Este efeito vem antes dos que usam rendererRef
  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return
    const renderer = createGridRenderer(canvas)
    if (!renderer) return
    rendererRef.current = renderer

    const measure = () => {
      const { clientWidth, clientHeight } = container
      setMeasured((prev) =>
        prev.width === clientWidth && prev.height === clientHeight
          ? prev
          : { width: clientWidth, height: clientHeight }
      )
    }
    measure()
    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(container)
    const intersectionObserver = new IntersectionObserver(([entry]) =>
      setIsInView(entry.isIntersecting)
    )
    intersectionObserver.observe(container)

    return () => {
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      renderer.destroy()
      rendererRef.current = null
    }
  }, [])

  useEffect(() => {
    rendererRef.current?.setStyle({
      squareSize,
      gridGap,
      flickerChance,
      color: parseColor(color),
      background: [0, image ? maxOpacity * backgroundOpacity : maxOpacity],
      logo: [maxOpacity * logoMinOpacity, maxOpacity],
    })
  }, [squareSize, gridGap, flickerChance, color, maxOpacity, backgroundOpacity, logoMinOpacity, image])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !gridWidth || !gridHeight) return
    const screenDpr = window.devicePixelRatio || 1
    // Em escalas inteiras (2x, 3x), com medidas inteiras, renderizar em 1x e ampliar
    // sem suavização dá o mesmo resultado com 4x/9x menos pixels
    const pixelPerfect = [screenDpr, squareSize, gridGap].every(Number.isInteger)
    canvas.style.imageRendering = pixelPerfect ? "pixelated" : "auto"
    rendererRef.current?.resize(
      gridWidth,
      gridHeight,
      pixelPerfect ? 1 : Math.min(screenDpr, maxDpr)
    )
  }, [gridWidth, gridHeight, maxDpr, squareSize, gridGap])

  // Rasteriza a imagem no tamanho do grid (1 pixel = 1 célula) e envia a máscara à GPU
  useEffect(() => {
    const renderer = rendererRef.current
    if (!renderer || !gridWidth || !gridHeight) return
    if (!image) {
      renderer.setMask(null)
      return
    }

    const cell = squareSize + gridGap
    const cols = Math.ceil(gridWidth / cell)
    const rows = Math.ceil(gridHeight / cell)
    const ratio = Math.min(cols / image.width, rows / image.height) * imageScale
    const w = image.width * ratio
    const h = image.height * ratio
    const baseX = imageAlign === "left" ? 0 : imageAlign === "right" ? cols - w : (cols - w) / 2
    const x = baseX + offsetX
    const y = (rows - h) / 2 + offsetY
    onImageBoundsRef.current?.({ x: x * cell, y: y * cell, width: w * cell, height: h * cell })

    const off = document.createElement("canvas")
    off.width = cols
    off.height = rows
    const ctx = off.getContext("2d", { willReadFrequently: true })
    if (!ctx) return
    ctx.drawImage(image, x, y, w, h)
    const pixels = ctx.getImageData(0, 0, cols, rows).data
    const data = new Uint8Array(cols * rows)
    for (let i = 0, p = 0; i < data.length; i++, p += 4) {
      const alpha = pixels[p + 3] / 255
      let value = alpha
      if (useLuminance) {
        value *= (0.299 * pixels[p] + 0.587 * pixels[p + 1] + 0.114 * pixels[p + 2]) / 255
      }
      if (invertImage) value = alpha > 0 ? 1 - value : 0
      data[i] = value >= imageThreshold ? 255 : 0
    }
    renderer.setMask({ cols, rows, data })
  }, [image, gridWidth, gridHeight, squareSize, gridGap, imageScale, imageAlign, offsetX, offsetY, imageThreshold, useLuminance, invertImage])

  // Timer em vez de requestAnimationFrame: a CPU só acorda `fps` vezes por segundo.
  // Com movimento reduzido não há timer: fica o quadro estático dos efeitos acima.
  useEffect(() => {
    if (!isInView || fps <= 0) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => {
      if (!document.hidden) rendererRef.current?.advance(1 / fps)
    }, 1000 / fps)
    return () => window.clearInterval(id)
  }, [isInView, fps])

  return (
    <div ref={containerRef} className={cn("h-full w-full", className)} {...props}>
      <canvas
        ref={canvasRef}
        className="pointer-events-none block"
        style={{ width: gridWidth, height: gridHeight }}
      />
    </div>
  )
}
