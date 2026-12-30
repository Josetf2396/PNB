# PNB

A React site for mobile and desktop, built with Vite and TypeScript. Animation uses [Motion](https://motion.dev/docs/react).

## Run it

Needs Node 22.12 or newer.

```sh
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local site |
| `npm run build` | Checks types and builds into `dist/` |
| `npm run preview` | Serves the built site |
| `npm run lint` | Checks the code for mistakes |

## Where things are

- `src/App.tsx`: the page and its placeholder text
- `src/components/Header.tsx`: navigation, with the links listed at the top
- `src/components/Reveal.tsx`: wrap anything in this to fade it in on scroll
- `src/index.css`: colors, spacing and layout; mobile first, desktop from 48rem (768px)

Import animation tools from `motion/react`. `MotionConfig` in `src/main.tsx` respects the visitor's reduced motion setting.
