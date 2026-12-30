# Workspace Official Website (`workspace-gc-website`)

Zero-dependency static marketing & release website for **Workspace — Group Chat for VS Code** (`SniperScript/workspace-gc-vscode`).

## Files
- `index.html` — Full responsive landing page (100dvh ambient video hero, interactive VS Code + Group Chat demo, 6-card Bento grid, Cyberproof security architecture, and live GitHub Releases installer).
- `styles.css` — Dark `#000` design system, pixel-display (`BubbledotICG-FinePos` / `DotGothic16`) + `Inter` typography, floating white pill navigation with 3-dot active indicator, and reduced-motion/WCAG styles.
- `app.js` — Interactive VS Code channel/AI simulator, cubic-eased hero counters, scroll-tracked navigation, OS CLI copy tabs, and live GitHub Releases API `.vsix` auto-updater.
- `favicon.svg` & `og-preview.svg` — Vector brand icons.

## Local Preview
Open `index.html` directly in any browser, or run a local static server:

```powershell
npx --yes serve C:\Users\sahaa\Downloads\workspace-gc-website
```

## 10-Second Hosting
Drop this folder directly onto **Vercel**, **Cloudflare Pages**, **Netlify Drop**, or copy into `docs/` on `main` to enable **GitHub Pages**. Every new release published to `SniperScript/workspace-gc-vscode` updates the site's version badges and `.vsix` download links automatically.
