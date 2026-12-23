# How this profile is made

Every picture here is a 3D scene in `kit.html`, drawn frame by frame by `render.mjs` and saved as animated WebP. Each scene is rendered twice, for GitHub's dark and light themes.

The menu is one picture cut into four links. The bar of glass really bends what is behind it: it is a cylinder with a refractive index, not an effect painted on top.

The cards show results, not decoration. `exitlie` has 55 cubes for 55 programs, 25 of them amber. `judgecheck` has 1,011 cubes for its 1,011 tests. In the small cards for merged fixes, the amber piece is the part that changed.

To render it yourself, put `three.module.min.js` in `vendor/`, and Libre Caslon Display, IBM Plex Sans and Archivo (WOFF2) in `fonts/`, then:

```
npm install puppeteer-core
CHROME=/path/to/chrome node render.mjs
```

The header comes from the renderer of [adhammomen.com](https://adhammomen.com) and is included here as finished frames only.
