# Zain Ul Abideen — portfolio

Live site: https://zainportfoli0.netlify.app/

The homepage is a custom, responsive HTML/CSS/JavaScript experience hosted in the existing Hugo/Toha project. It uses original images and real project evidence, with no frontend framework or animation dependency. The original Toha theme, configuration and section data remain in the repository.

## Editing the homepage

- `portfolio/index.html`: personal profile, featured project case studies, experience and links.
- `static/files/portfolio/portfolio.css`: design system and responsive layouts.
- `static/files/portfolio/portfolio.js`: project filters, navigation, theme, and certificate viewer.
- `assets/images/`: image assets published by Hugo's `layouts/home.html`.
- `static/files/resume.pdf`: current CV.

## Development

Use the existing Hugo workflow with mise:

```sh
mise install
mise run server
```

For an independent preview of just the custom homepage (Node.js 22+):

```sh
node scripts/preview-portfolio.mjs
python -m http.server 8000 --directory .portfolio-preview
```

Open http://localhost:8000. The preview is not a replacement for the full Hugo production build. Netlify retains its existing Hugo deployment configuration.

## License

MIT
