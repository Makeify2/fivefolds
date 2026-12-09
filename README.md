# FiveFolds

Portfolio site for FiveFolds, two developers working remotely together: makeify and yuk1n0w.

Built with Vite, React and plain CSS.

```sh
npm install
npm run dev      # local dev server
npm run build    # static output in dist/
npm run preview  # serve the built output
```

- `index.html` — document shell, fonts and meta tags
- `src/App.jsx` — page markup
- `src/styles.css` — styles
- `src/hooks/useSmoothScroll.js` — Lenis smooth scrolling wired into GSAP
- `src/components/struq/` — Struq motion primitives adapted for Vite

## Deployment

Use **Settings → Pages → Source → GitHub Actions** to enable the deployment workflow. It builds and publishes `dist/` on pushes to `main`. For other static hosts, run `npm ci` and `npm run build`, then publish `dist/`. The generated asset URLs work at the root of a domain and under `/fivefolds/`.

## Motion

The folded cover and project spread use GSAP ScrollTrigger on the Lenis scroll clock. The Struq weighted motion tokens set the timing, and reduced-motion mode shows the settled layout.

Projects: [Mochi](https://git.yuk1n0w.dev/yuk1n0w/Mochi), [Ancord](https://git.yuk1n0w.dev/yuk1n0w/Ancord), GoFiveChat.
