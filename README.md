# Relay Token Price Comparison

An open-source token price comparison tool for AI API relay services built with Next.js 16.

## Features

- Multi-model price comparison (Claude, GPT, Gemini, etc.)
- Multiple pricing dimensions (pay-as-you-go, monthly, minimum deposit)
- Interactive bar charts
- Filter unstable providers
- Bilingual support (English/Chinese)
- Static export support

## Tech Stack

- Next.js 16.1.2
- React 19
- TypeScript
- Tailwind CSS 4
- Recharts

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

## Project Structure

```
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/
│   ├── ui/              # UI components
│   ├── TokenPriceChart.tsx
│   └── LanguageSwitcher.tsx
└── lib/
    ├── data.ts          # Provider data
    ├── i18n.ts          # Translations
    ├── utils.ts         # Utilities
    └── locales/         # Language files
```

## License

MIT
