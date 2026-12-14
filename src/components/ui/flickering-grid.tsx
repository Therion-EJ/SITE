import React, { useCallback, useEffect, useMemo, useRef, useState } from "react"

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
  /** Quadros por segundo da animação. O piscar não precisa de 60fps. Padrão 30 */
  fps?: number
  /** Teto do devicePixelRatio: em telas 3x o canvas teria 9x os pixels. Padrão 2 */
  maxDpr?: number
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
  fps = 30,
  maxDpr = 2,
  ...props
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 })
  const [image, setImage] = useState<HTMLImageElement | null>(null)

  useEffect(() => {
    if (!imageSrc) {
      setImage(null)
      return
    }
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => setImage(img)
    img.src = imageSrc
  }, [imageSrc])

  // Rasteriza a imagem no tamanho do grid (1 pixel = 1 célula) e gera a máscara
  // Ref para não recriar o grid quando o pai passar uma nova função a cada render
  const onImageBoundsRef = useRef(onImageBounds)
  onImageBoundsRef.current = onImageBounds

  const buildMask = useCallback(
    (cols: number, rows: number): Uint8Array | null => {
      if (!image) return null
      const off = document.createElement("canvas")
      off.width = cols
      off.height = rows
      const octx = off.getContext("2d", { willReadFrequently: true })
      if (!octx) return null
      const ratio = Math.min(cols / image.width, rows / image.height) * imageScale
      const w = image.width * ratio
      const h = image.height * ratio
      const baseX =
        imageAlign === "left" ? 0 : imageAlign === "right" ? cols - w : (cols - w) / 2
      const x = baseX + (imageOffset?.x ?? 0)
      const y = (rows - h) / 2 + (imageOffset?.y ?? 0)
      const cell = squareSize + gridGap
      onImageBoundsRef.current?.({ x: x * cell, y: y * cell, width: w * cell, height: h * cell })
      octx.drawImage(
        image,
        x,
        y,
        w,
        h
      )
      const data = octx.getImageData(0, 0, cols, rows).data
      const mask = new Uint8Array(cols * rows)
      for (let x = 0; x < cols; x++) {
        for (let y = 0; y < rows; y++) {
          const p = (y * cols + x) * 4
          const a = data[p + 3] / 255
          let v = a
          if (useLuminance) {
            const lum = (0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2]) / 255
            v = lum * a
          }
          if (invertImage) v = a > 0 ? 1 - v : 0
          // o grid é indexado por coluna: i * rows + j
          mask[x * rows + y] = v >= imageThreshold ? 1 : 0
        }
      }
      return mask
    },
    [image, squareSize, gridGap, imageScale, imageAlign, imageOffset?.x, imageOffset?.y, imageThreshold, useLuminance, invertImage]
  )

  const randomOpacity = useCallback(
    (inLogo: boolean) =>
      inLogo
        ? maxOpacity * (logoMinOpacity + Math.random() * (1 - logoMinOpacity))
        : Math.random() * maxOpacity * backgroundOpacity,
    [maxOpacity, logoMinOpacity, backgroundOpacity]
  )

  const memoizedColor = useMemo(() => {
    const toRGBA = (color: string) => {
      if (typeof window === "undefined") {
        return `rgba(0, 0, 0,`
      }
      const canvas = document.createElement("canvas")
      canvas.width = canvas.height = 1
      const ctx = canvas.getContext("2d")
      if (!ctx) return "rgba(255, 0, 0,"
      ctx.fillStyle = color
      ctx.fillRect(0, 0, 1, 1)
      const [r, g, b] = Array.from(ctx.getImageData(0, 0, 1, 1).data)
      return `rgb(${r}, ${g}, ${b})`
    }
    return toRGBA(color)
  }, [color])

  const setupCanvas = useCallback(
    (canvas: HTMLCanvasElement, width: number, height: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      const cols = Math.ceil(width / (squareSize + gridGap))
      const rows = Math.ceil(height / (squareSize + gridGap))

      const squares = new Float32Array(cols * rows)
      const mask = buildMask(cols, rows)
      for (let i = 0; i < squares.length; i++) {
        squares[i] = mask ? randomOpacity(mask[i] === 1) : Math.random() * maxOpacity
      }

      return { cols, rows, squares, dpr, mask }
    },
    [squareSize, gridGap, maxOpacity, buildMask, randomOpacity, maxDpr]
  )

  const updateSquares = useCallback(
    (squares: Float32Array, deltaTime: number, mask: Uint8Array | null) => {
      for (let i = 0; i < squares.length; i++) {
        if (Math.random() < flickerChance * deltaTime) {
          squares[i] = mask ? randomOpacity(mask[i] === 1) : Math.random() * maxOpacity
        }
      }
    },
    [flickerChance, maxOpacity, randomOpacity]
  )

  const drawGrid = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number,
      cols: number,
      rows: number,
      squares: Float32Array,
      dpr: number
    ) => {
      ctx.clearRect(0, 0, width, height)
      // Cor fixa + globalAlpha por célula: evita montar e interpretar uma
      // string rgba() para cada quadrado em cada quadro
      ctx.fillStyle = memoizedColor
      const step = (squareSize + gridGap) * dpr
      const size = squareSize * dpr
      for (let i = 0; i < cols; i++) {
        const x = i * step
        for (let j = 0; j < rows; j++) {
          const opacity = squares[i * rows + j]
          if (opacity < 0.01) continue
          ctx.globalAlpha = opacity
          ctx.fillRect(x, j * step, size, size)
        }
      }
      ctx.globalAlpha = 1
    },
    [memoizedColor, squareSize, gridGap]
  )

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    const ctx = canvas?.getContext("2d") ?? null
    let animationFrameId: number | null = null
    let resizeObserver: ResizeObserver | null = null
    let intersectionObserver: IntersectionObserver | null = null
    let gridParams: ReturnType<typeof setupCanvas> | null = null

    if (canvas && container && ctx) {
      const updateCanvasSize = () => {
        const newWidth = width || container.clientWidth
        const newHeight = height || container.clientHeight
        setCanvasSize({ width: newWidth, height: newHeight })
        gridParams = setupCanvas(canvas, newWidth, newHeight)
      }

      updateCanvasSize()

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      const frameInterval = 1000 / fps
      let lastTime = 0
      const animate = (time: number) => {
        if (!isInView || !gridParams) return

        // Limita o FPS: pula quadros até passar o intervalo
        if (lastTime && time - lastTime < frameInterval) {
          animationFrameId = requestAnimationFrame(animate)
          return
        }
        const deltaTime = lastTime ? (time - lastTime) / 1000 : 0
        lastTime = time

        if (!reduceMotion) updateSquares(gridParams.squares, deltaTime, gridParams.mask)
        drawGrid(
          ctx,
          canvas.width,
          canvas.height,
          gridParams.cols,
          gridParams.rows,
          gridParams.squares,
          gridParams.dpr
        )
        // Movimento reduzido: desenha uma vez (o logo continua visível) e para
        if (!reduceMotion) animationFrameId = requestAnimationFrame(animate)
      }

      resizeObserver = new ResizeObserver(() => {
        updateCanvasSize()
        // após um resize o canvas é limpo: redesenha já, mesmo com movimento reduzido
        if (reduceMotion && isInView) animationFrameId = requestAnimationFrame(animate)
      })
      resizeObserver.observe(container)

      intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          setIsInView(entry.isIntersecting)
        },
        { threshold: 0 }
      )
      intersectionObserver.observe(canvas)

      if (isInView) {
        animationFrameId = requestAnimationFrame(animate)
      }
    }

    return () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId)
      }
      if (resizeObserver) {
        resizeObserver.disconnect()
      }
      if (intersectionObserver) {
        intersectionObserver.disconnect()
      }
    }
  }, [setupCanvas, updateSquares, drawGrid, width, height, isInView, fps])

  return (
    <div
      ref={containerRef}
      className={cn(`h-full w-full ${className}`)}
      {...props}
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none"
        style={{
          width: canvasSize.width,
          height: canvasSize.height,
        }}
      />
    </div>
  )
}
