# Shruti — portfolio

React + Vite, multi-page (React Router), no CSS framework.

## Pages
| Route | File | Content from |
|---|---|---|
| `/` | `src/pages/Home.jsx` | `src/data/profile.js` + previews of the others |
| `/projects` | `src/pages/Projects.jsx` | `src/data/projects.js` |
| `/experience` | `src/pages/Experience.jsx` | `src/data/experience.js` |
| `/stack` | `src/pages/Stack.jsx` | `src/data/stack.js` |

**To add a page:** create `src/pages/Foo.jsx`, add a `<Route>` in `src/App.jsx` and an entry in `pages` in `src/components/Nav.jsx`. The nav highlight and the ⌘K menu pick it up automatically.

## Personalize
- Photo: `public/photo.jpg` (4:5 crop). Résumé: `public/resume.pdf`.
- Email, GitHub and LinkedIn: `links` in `src/data/profile.js`. Set any of them to `""` to hide it.
- Colours and fonts: the tokens at the top of `src/styles/base.css`.

## Run
```bash
npm install
npm run dev
```

## Deploy (Vercel)
Push to GitHub, then **Add New → Project → Import**. Vercel detects Vite. `vercel.json` sends every route to `index.html`, so `/projects` and the other pages work when you refresh or share a link.
