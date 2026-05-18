# North Indian Astrology Chart Generator

A fully client-side web app for creating traditional North Indian diamond-style Vedic astrology charts. The app supports a single Rashi chart or a Rashi + Divisional chart workflow, clickable chart houses, notes, and export to PDF, JPG, or PNG.

## Features

- Instant flow selection for `Single Chart` or `Rashi + Divisional Chart`
- Ascendant selection that opens the blank chart editor immediately
- Clickable chart houses for planet placement
- Floating planet selector with two-letter planet abbreviations
- Planet auto-filtering so each next house shows only remaining unplaced planets
- Per-chart clear button to reset planet placements
- Per-chart notes fields
- Export charts and notes as PDF, JPG, or PNG
- Responsive mobile layout with larger chart display on phones
- Dark mode toggle
- Static export ready for GitHub Pages

## Tech Stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS
- html2canvas
- jsPDF
- lucide-react

## Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3050/
```

If the dev server shows an old error after a production build, stop the server and run `npm run dev` again. Dev output uses `.next`, while static export output uses `out`.

## Production Build

Create a static production export:

```bash
npm run build
```

The static site is generated in:

```text
out/
```

## App Flow

1. Choose `Single Chart` or `Rashi + Divisional Chart`.
2. Select the required ascendant.
3. The blank chart editor opens immediately.
4. Click any chart house to open the floating planet selector.
5. Select planet abbreviations such as `Su`, `Mo`, `Ma`, `Me`, `Ju`, `Ve`, `Sa`, `Ra`, and `Ke`.
6. Add notes below each chart.
7. Use `Download` to export charts and notes as `PDF`, `JPG`, or `PNG`.

## Chart Logic

House placement is calculated from the selected ascendant and each planet's sign.

```ts
houseNumber = ((planetSignIndex - ascendantIndex + 12) % 12) + 1;
```

House 1 is always the ascendant house and is marked with `Asc`. The sign numbers rotate based on the selected ascendant.

## GitHub Pages Deployment

This repo includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

To deploy:

1. Push the project to GitHub.
2. Go to repository `Settings` > `Pages`.
3. Set `Build and deployment` source to `GitHub Actions`.
4. Push to the `main` branch.

The workflow installs dependencies, runs `npm run build`, prepares the `out` folder, and uploads it to GitHub Pages.

For normal project repositories, the app automatically uses the repository name as the GitHub Pages base path. For example:

```text
https://YOUR_USERNAME.github.io/north-indian-chart-style/
```

For a user or organization Pages repository like `YOUR_USERNAME.github.io`, no base path is applied.

To force a custom base path, set this repository variable or workflow environment variable:

```text
NEXT_PUBLIC_BASE_PATH=/your-custom-path
```

## Project Structure

```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    AscendantSelector.tsx
    DownloadButton.tsx
    MultiStepForm.tsx
    NorthIndianChart.tsx
    NumberOfChartsSelector.tsx
    PlanetForm.tsx
    ThemeToggle.tsx
  lib/
    data.ts
    types.ts
    utils.ts
```

## Notes

- `out/`, `.next/`, `dist/`, and `node_modules/` are ignored by Git.
- `dist/` is no longer used by the active build pipeline.
- The app is fully client-side and does not require a backend server after export.

## License

MIT
