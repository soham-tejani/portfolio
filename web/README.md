# Portfolio source

The site at https://sohamtejani.com is built from this folder with Vite + React + GSAP.
The layout is the MIT-licensed "Marginalia Portfolio Template" by Kedhareswer Naidu
(`src/marginalia-portfolio-template.tsx`), with these local changes:

- the "Education" sheet is titled "Experience" (it lists work history plus the degree);
- scroll reveals use `toggleActions: "play none none none"` instead of `once: true`
  (GSAP's `once` triggers could crash ScrollTrigger on load and leave a blank page).

The resume page (`resume.html`) uses the MIT-licensed "Sidebar Portfolio Template" by the same author
(`src/sidebar-portfolio-template.tsx`), with two local changes: roles without dates hide the date line
(used for client projects), and a second Download button sits in the hero next to View Experience.
Both Download buttons fetch `assets/Soham-Tejani-Resume.pdf`.

Content: homepage in `src/main.tsx`, resume in `src/resume.tsx`.

## Edit and publish

```bash
cd web
npm install        # first time only
npm run build      # writes ../index.html, ../resume.html and ../app/*.js
```

Then commit the repo root (`index.html`, `resume.html`, `app/`) and push to `main`; GitHub Pages serves the root.
Images are in `../assets/work/`.
