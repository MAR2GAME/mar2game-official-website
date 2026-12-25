# Mar2game official website

Vue 3 + Vite implementation of the Mar2game public website. This is a front-end-only project. It has no API, PHP, database or login service. The project keeps the site content and asset paths separate from the page components so the static build can be deployed without WordPress or a database.

## Development

```powershell
npm install
npm run dev
```

## Production build

```powershell
npm run build
npm run preview
```

The deployable output is `dist/`. Configure the web server to serve `index.html` as the SPA fallback so `/blog/` and `/index.php/380-2/` resolve to the Vue router. `public/` contains the compatibility feeds, sitemap, robots file and 404 page.

## Structure

- `src/components/site` contains page sections and navigation
- `src/components/ui` contains small reusable display components
- `src/content` contains page copy and game data
- `src/views` contains route-level pages
- `src/styles` contains tokens, global styles and motion rules
- `public/assets` contains the selected local media and fonts
mar2game-official-website
