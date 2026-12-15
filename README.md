# fml-unibo.github.io

The page of the Flight Mechanics Laboratory, University of Bologna, on GitHub:
<https://fml-unibo.github.io/>. It collects the software of the laboratory by area (today:
sizing). The logo in the header of each tool opens it.

- To add a tool to an area: copy one `<li>` block of its list in `index.html` and change
  the drawing, the name, the sentence and the link.
- When a tool becomes public, add its pages to `sitemap.xml` (read by the search engines
  through `robots.txt`).
- To add an area: copy a whole `<section class="area">` with its title and sentence.
- To add a page (for instance `people.html`): copy `index.html`, keep its `<head>`, header
  and footer, and change what is in `<main>`. Every page shares `style.css` and `theme.js` (raise their `?v=` in every page when you change them, so browsers do not keep the old copy)
  (light/dark switch, remembered across the pages). With more than one page, add links
  between them in the header or the footer.

The logo of the laboratory (`assets/logo_lab.svg`, and its two chevrons `assets/x-*.png`) is not free to reuse. The fonts in
`assets/fonts` are IBM Plex Sans and Serif (SIL Open Font License 1.1, `assets/fonts/OFL.txt`).
