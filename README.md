# mohamedtareqws.github.io

Personal portfolio of Mohamed Tarek Salah — a 3D, bilingual (Arabic / English), dark-and-light single page.
Static site, no build step, hosted on GitHub Pages.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page. All sections and the English copy live here. |
| `site.css` | Design tokens, layout, glass, motion. Dark is the default; `[data-theme="light"]` overrides it. |
| `site.js` | Language + theme switching, the three.js scene, tilt, reveal, scroll progress. |
| `three.min.js` | three.js r155, vendored so the page never depends on a CDN. |
| `portrait.jpg` | The portrait in the hero. |
| `hero-dark.jpg`, `hero-light.jpg` | The calm background photographs, one per theme. |

## Change the photo

Replace `portrait.jpg` with a new file of the same name (square-ish, 4:5 crops best,
about 800 x 1000 px). Nothing else needs editing.

## Change the words

English is written directly in `index.html`; each editable element carries a
`data-i18n="key"` attribute. Arabic for the same key lives in the `COPY.ar` object at
the top of `site.js`. Edit both to keep the two languages in step.

## Contact details

Email, LinkedIn and GitHub are the three `.linkrow` links in the `#contact` section
of `index.html`.

## Credits

Background photography from Pexels (free to use): misty fjord by the Pexels
community, calm sea horizon by the Pexels community. three.js is MIT licensed.
