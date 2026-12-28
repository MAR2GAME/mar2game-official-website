# Mar2game official website

Vue 3 + Vite implementation of the Mar2game public website. This is a front-end-only project. It has no API, PHP, database or login service. The project keeps the site content and asset paths separate from the page components so the static build can be deployed without WordPress or a database.

## Development

```powershell
npm ci
npm run dev
```

## Production build

```powershell
npm run build
npm run preview
```

The build creates directory indexes in `dist/` for `/blog/`, `/index.php/` and `/index.php/380-2/`. A static host can serve these paths directly and return a real 404 for missing files. The Vue router maps `/?p=380` and `/?page_id=380` to `/blog/` in the browser, keeping other query parameters and the fragment. This requires JavaScript. Feeds are available at `/feed.xml` and `/comments-feed.xml`. GitHub Pages cannot apply the Nginx rules for legacy RSS paths or issue query-based HTTP 301 responses.

## GitHub Pages

1. In **Settings → Pages**, select **GitHub Actions** as the source.
2. Under **Actions → Publish Mar2game to GitHub Pages**, run the workflow on `main` if Pages was disabled when the workflow was first pushed. Subsequent pushes to `main` automatically build with Node 24 and publish only `dist/`.
3. Set **Custom domain** to `mar2game.com` before changing DNS. The site expects a domain root, including absolute `/assets/` paths. The default GitHub project subdirectory is unsuitable for testing these paths.
4. Follow [GitHub's DNS instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) for the apex domain and `www`. Verify both certificates, enable **Enforce HTTPS** and test the home page and both Blog paths by reloading each URL.

## Structure

- `src/components/site` contains page sections and navigation
- `src/components/ui` contains small reusable display components
- `src/content` contains page copy and game data
- `src/views` contains route-level pages
- `src/styles` contains tokens, global styles and motion rules
- `public/assets` contains the selected local media and fonts
