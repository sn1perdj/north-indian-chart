# North Indian Astrology Chart Generator

A fully client-side, responsive web application for generating traditional North Indian Diamond style Vedic astrology charts (Kundali).

## Features

- **Multi-step wizard** with progress indicator for guided chart generation
- **Flexible chart generation**: Generate 1 chart (Rashi or Navamsha) or both together
- **Independent ascendants**: Select separate ascendants for Rashi and Navamsha charts
- **Checkbox-based planet placement**: Efficient grid of 12 signs x 9 planets with auto-hide for assigned planets
- **North Indian Diamond Chart** rendering with proper house mapping
- **Sign numbers displayed** in houses (rotates based on ascendant selection)
- **Planet abbreviations** displayed prominently inside houses
- **Side-by-side layout** for Rashi and Navamsha charts on desktop
- **Live preview** while entering planet placements
- **Dark mode** support with elegant gold-accented theme
- **Download charts** as PNG images using html2canvas
- **Mobile responsive** design with adaptive layouts
- **Print-friendly** layouts

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- html2canvas
- lucide-react

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3050](http://localhost:3050) in your browser.

## Building for Production

```bash
npm run build
```

The static export will be generated in the `dist` folder.

## Application Flow

1. **Select number of charts**: Choose to generate 1 chart or both Rashi + Navamsha
2. **Select chart type** (if 1 chart): Choose Rashi (D-1) or Navamsha (D-9)
3. **Select ascendant(s)**: 
   - If 2 charts: Select Rashi ascendant, then Navamsha ascendant
   - If 1 chart: Select ascendant for the chosen chart type
4. **Enter planet placements**: Use the checkbox grid to assign planets to signs
   - Each sign row shows available planet checkboxes
   - Once a planet is checked, it disappears from other signs
   - Uncheck to make it available again
   - Remaining planets banner shows what's left to place
5. **View generated charts**: Charts display side-by-side on desktop

## Chart Display

- **House 1** (top diamond) is always the ascendant, marked with "Asc"
- Houses display **sign numbers** (1-12) based on ascendant rotation
  - Example: Cancer ascendant → House 1 shows `4`, House 2 shows `5`, etc.
- **Planet abbreviations** shown prominently inside their respective houses
- Traditional North Indian diamond (shatkona) layout with fixed house positions

## Chart Logic

The application uses standard Vedic astrology formulas:

- **House Mapping**: Signs rotate clockwise based on the selected ascendant.
- **Planet Placement**: Planets are placed into houses dynamically based on their sign position relative to the ascendant.
- **Formula**: `houseNumber = ((planetSignIndex - ascendantIndex + 12) % 12) + 1`

## Project Structure

```
src/
├── app/                          # Next.js app router pages
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/                   # React components
│   ├── AscendantSelector.tsx     # Zodiac sign selection cards
│   ├── DownloadButton.tsx        # PNG export via html2canvas
│   ├── MultiStepForm.tsx         # Main wizard container
│   ├── NorthIndianChart.tsx      # SVG diamond chart renderer
│   ├── NumberOfChartsSelector.tsx # 1 or 2 charts selection
│   ├── PlanetForm.tsx            # Checkbox grid for planet placement
│   ├── SingleChartTypeSelector.tsx # Rashi vs Navamsha selector
│   └── ThemeToggle.tsx           # Dark/light mode toggle
├── lib/                          # Utilities and data
│   ├── data.ts                   # Zodiac signs and planets data
│   ├── types.ts                  # TypeScript interfaces
│   └── utils.ts                  # Chart calculation logic
```

## Configuration

- **Port**: Development server runs on port `3050` (configured in `package.json`)
- **Export**: Static site generation to `dist/` folder

## Deploy to GitHub Pages

This project is configured for automatic deployment to GitHub Pages via GitHub Actions.

### Setup Steps

1. **Create a GitHub repository** (e.g., `north-indian-chart-style`)

2. **Push this code to the `main` branch**:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/north-indian-chart-style.git
git push -u origin main
```

3. **Enable GitHub Pages** in your repository settings:
   - Go to **Settings** → **Pages**
   - Under **Build and deployment**, select **Source**: `GitHub Actions`

4. **Done!** The workflow will automatically build and deploy on every push to `main`.
   - Your site will be live at: `https://YOUR_USERNAME.github.io/north-indian-chart-style/`

### Important Note

If your repository name is different from `north-indian-chart-style`, update the `basePath` and `assetPrefix` in `next.config.js`:

```js
basePath: '/YOUR_REPO_NAME',
assetPrefix: '/YOUR_REPO_NAME',
```

## License

MIT
