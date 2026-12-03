# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```


# Car Lists 

React + TypeScript frontend application built using Vite.

## Tech Stack

- React
- TypeScript
- Vite
- CSS
- Axios
- Vitest
- React Testing Library(RTL)


## Prerequisites

- Node.js
- npm

## Installation

Navigate to the frontend directory:

cd UI

Install dependencies:

npm install


## Environment Configuration

Create a `.env` file in the UI root directory:

VITE_CAR_API_BASE_URL=http://localhost:5000/api

Use environment variables in your application instead of hardcoding API URLs.

Example:

const API_URL = import.meta.env.VITE_CAR_API_BASE_URL;


## Run Development Server

npm run dev

Vite will provide a local development URL, usually:

http://localhost:5173



## Testing Strategy

Frontend tests use Vitest and React Testing Library.

Test coverage includes:

- Component rendering
- Car information display
- User interactions
- Loading states
- Error states


## Development Guidelines

- Use functional components.
- Use TypeScript interfaces and types.
- Use reusable components.
- Keep API calls inside service modules.
- Keep components focused on UI responsibilities.
- Write unit tests for reusable components.
- Use environment variables for API configuration.

## Available Scripts

`npm run dev` : Start development server 
`npm run build` : Build application
`npm run preview` : Preview production build 
`npm run lint` : Run ESLint 
`npm run test` : Run Vitest in watch mode 
