---
name: project-guide
description: Provides repository-specific context for developing the ZENTINEL React and Vite frontend. Use when changing or explaining this project.
---

# ZENTINEL project guidance

- Read the relevant source and styles before making changes. The app entry point is `src/main.jsx`; it renders `Login` from `src/Login.jsx` and loads `src/login.css`.
- Reuse existing components and styling conventions in `src/`. Keep changes focused and preserve responsive behavior and accessible interactions.
- Use the scripts in `package.json`: `npm run dev` starts the development server, `npm run build` creates the production build, and `npm run preview` serves that build.
- Run `npm run build` after source changes. Do not commit generated `dist/` output or `node_modules/`.
- There is no test or lint script currently defined in `package.json`; do not claim those checks were run.
