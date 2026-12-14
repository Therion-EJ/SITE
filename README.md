# Therion — Site institucional

Site da Therion, Empresa Júnior de Engenharia de Computação.

## Tecnologias

- Vite + React + TypeScript
- Tailwind CSS (+ `tailwindcss-animate`)
- [Magic UI](https://magicui.design) (componentes copiados para `src/components/ui`, baseados em `framer-motion`, `clsx`, `tailwind-merge`, `class-variance-authority` e `lucide-react`)

## Desenvolvimento

```sh
npm install
npm run dev      # servidor local em http://localhost:8080
npm run build    # build de produção
npm run lint
npm test
```

## Adicionando componentes Magic UI

```sh
npx shadcn@latest add "https://magicui.design/r/<componente>.json"
```
