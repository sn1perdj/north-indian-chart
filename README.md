# North Indian Astrology Chart Generator

A fully client-side, responsive web application for generating traditional North Indian Diamond style Vedic astrology charts (Kundali).

## Features

- **Multi-step wizard** for easy data entry
- **North Indian Diamond Chart** generation with proper house mapping
- **Rashi (D-1)** and **Navamsha (D-9)** chart support
- **Live preview** while entering planet placements
- **Dark mode** support with elegant gold-accented theme
- **Download charts** as PNG images using html2canvas
- **Mobile responsive** design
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

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building for Production

```bash
npm run build
```

The static export will be generated in the `dist` folder.

## Chart Logic

The application uses standard Vedic astrology formulas:

- **House Mapping**: Signs rotate clockwise based on the selected ascendant.
- **Planet Placement**: Planets are placed into houses dynamically based on their sign position relative to the ascendant.

## Project Structure

```
src/
├── app/                  # Next.js app router pages
├── components/           # React components
│   ├── AscendantSelector.tsx
│   ├── ChartTypeSelector.tsx
│   ├── DownloadButton.tsx
│   ├── MultiStepForm.tsx
│   ├── NorthIndianChart.tsx
│   ├── PlanetForm.tsx
│   └── ThemeToggle.tsx
├── lib/                  # Utilities and data
│   ├── data.ts           # Zodiac signs and planets
│   ├── types.ts          # TypeScript interfaces
│   └── utils.ts          # Chart calculation logic
```

## License

MIT
