# Vector Database Governance Dashboard

A responsive, interactive web dashboard that enables users to explore data governance and regulatory compliance characteristics of popular vector databases across different regulatory regions.

## Features

- Interactive database catalog with filtering capabilities
- Detailed governance and compliance information
- Regional compliance analysis (EU, US, India, Global)
- Comparison mode for side-by-side evaluation
- Accessibility-first design with WCAG 2.1 AA compliance

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Testing**: Jest + React Testing Library

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) to view the application.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/     # React components
├── data/          # Database catalog and mock data
├── types/         # TypeScript type definitions
├── utils/         # Utility functions
├── App.tsx        # Main application component
├── main.tsx       # Application entry point
└── index.css      # Global styles
```

## Development Status

This project is currently under development. The basic project structure and dependencies have been set up. Individual features will be implemented incrementally according to the implementation plan.