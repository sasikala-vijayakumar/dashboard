# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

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

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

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


✅ Project Setup

Vite - Fast development server and build tool
React 19 - Latest version with all modern features
TypeScript - Full type safety and better IDE support
Redux Toolkit 2.0 - Modern state management with slices
Material-UI 5 - Professional UI components
React Router 6 - Client-side routing

✅ Core Features Implemented

Users List Page (/)

Displays all 10 users from users.json
Material-UI Grid layout with responsive cards (12 cols / 6 md / 4 sm)
User cards show: Name, Email, Company
Hover effects with smooth animations
Click to navigate to user detail page
Loading states with spinner
Error handling with alerts

User Detail Page (/user/:id)

Complete user info display (name, email, phone, website, company)
Posts management section
Search/filter posts by title (real-time)
Pagination (5 posts per page) with Material-UI Pagination component
"Back to Users" navigation button
Post Management

✅ Add Post - Dialog form to create new posts
✅ Edit Post - Modal editor for existing posts
✅ Delete Post - With confirmation dialog
✅ Search - Real-time filtering by title
✅ Pagination - Load more functionality with numbered pages
Changes are stored in local Redux state (no file persistence as required)

📁 Project Structure
src/
├── pages/           # Page components (UsersList, UserDetail)
├── store/           # Redux store, slices (users, posts)
├── hooks/           # Custom hooks (useFetchUsers, useFetchPosts)
├── types/           # TypeScript type definitions
├── components/      # Reusable components
├── App.tsx          # Main app with routing
└── main.tsx         # Entry point

data/
├── users.json       # 10 mock users
└── posts.json       # 14 mock posts (distributed across users)

🚀 Key Technologies

State Management: Redux Toolkit with type-safe slices
Async Operations: Custom hooks with loading/error states
UI Framework: Material-UI (MUI) with Emotion for styling
Routing: React Router v6 with parameter handling
Data Format: JSON files served via Vite's public folder.
TypeScript: Strict mode with type-only imports.

🎨 UI Enhancements

✅ Material Design compliance
✅ Responsive grid layout (mobile, tablet, desktop)
✅ Smooth hover animations on cards
✅ Modal dialogs for add/edit posts
✅ Loading spinners and error alerts
✅ Professional AppBar header with navigation
✅ Pagination controls for large lists

⚡ Running the Application

# Development server
npm run dev          # http://localhost:5173

# Production build
npm run build        # Builds to dist/

# Preview build
npm run preview      # Preview the production build

📊 Redux State Structure

{
  users: { data: User[], loading: boolean, error: string | null },
  posts: { data: Post[], loading: boolean, error: string | null }
}

🔧 Additional Features

Simulated network delays (300-500ms) for realistic UX
Type-safe Redux with TypeScript
Functional components with React Hooks only
No external state libraries needed (Redux Toolkit included)
SEO-friendly with proper heading hierarchy
