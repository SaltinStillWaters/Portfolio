# Portfolio — Mychal Pejana

Personal portfolio site: projects, experience, resume, and contact.

**Live:** https://pejana.up.railway.app

## Stack
- Vue 3 + TypeScript, Vite
- Vuetify 3
- Plus Jakarta Sans / JetBrains Mono

## Develop
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Structure
- `src/components/` — page sections (`About`, `Projects`, `Experience`, `Resume`, `Contact`) plus header, footer and the project overlay
- `src/composables/useScrollSpy.ts` — active-section tracking for the nav
- `public/` — images, experience photos, and `Resume.pdf`
