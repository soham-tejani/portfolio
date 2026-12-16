# Portfolio source

The site at https://sohamtejani.com is built from this folder with Vite + React + GSAP.
The layout is the MIT-licensed "Marginalia Portfolio Template" by Kedhareswer Naidu
(`src/marginalia-portfolio-template.tsx`), with these local changes:

- the "Education" sheet is titled "Experience" (it lists work history plus the degree);
- scroll reveals use `toggleActions: "play none none none"` instead of `once: true`
  (GSAP's `once` triggers could crash ScrollTrigger on load and leave a blank page).

All content lives in `src/main.tsx`.

## Edit and publish

```bash
cd web
npm install        # first time only
npm run build      # writes ../index.html and ../app/*.js
```

Then commit the repo root (`index.html`, `app/`) and push to `main`; GitHub Pages serves the root.
Images are in `../assets/work/`.
