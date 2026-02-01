# Posterized E-Commerce - Project Structure

## Directory Structure

```
posterized-ecommerce/
├── src/
│   ├── assets/          # Static assets (images, fonts, etc.)
│   ├── components/      # Reusable React components
│   ├── context/         # React Context providers (CartContext, etc.)
│   ├── pages/           # Page components (HomePage, ProductPage, etc.)
│   ├── services/        # API services and mock data
│   ├── types/           # TypeScript type definitions
│   ├── utils/           # Utility functions
│   ├── App.tsx          # Main App component
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles (Tailwind)
├── public/              # Public static files
├── .prettierrc          # Prettier configuration
├── eslint.config.js     # ESLint configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── tsconfig.json        # TypeScript configuration
└── vite.config.ts       # Vite configuration
```

## Technology Stack

- **React 18+** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **ESLint** - Code linting
- **Prettier** - Code formatting

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Format code
npx prettier --write .
```

## Phase 1 Scope

This is a **UI-only implementation** with:
- Mock data for products and collections
- LocalStorage for cart persistence
- No backend integration
- Static hosting ready

Backend integration will be added in Phase 2.
