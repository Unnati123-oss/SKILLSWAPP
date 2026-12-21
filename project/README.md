# SkillSwap frontend

A complete responsive SkillSwap frontend built with React, Vite, TypeScript, React Router, and Lucide icons. It is intentionally frontend-only: there is no backend, database, authentication server, API key, or paid service included.

## Run locally

```bash
npm install
npm run dev
```

## Included experiences

- Landing page with responsive editorial layout
- Login and signup demo flow with onboarding skill selection
- Discover feed with search, category filters, bookmarks, connections, and simulated sessions
- Match recommendations with local connection state
- Communities with search, topic filters, join/leave state, discussions, and upcoming sessions
- Messages with local conversation history and working send flow
- Simulated live room with participant tiles, mic/camera toggles, screen-share control, chat, and leave flow
- Interactive whiteboard with pen, eraser, line, rectangle, text, colors, brush sizing, undo, redo, clear, and fullscreen
- Editable profile with local profile details and photo selection
- Settings with light/dark themes and local preferences

## Where to connect a backend

The mock data lives in `src/data/mockData.ts`. Browser persistence helpers live in `src/services/storage.ts`. Replace those service functions with REST calls or your preferred backend when you are ready. The live room, messages, and whiteboard are clearly labeled as simulated and do not sync between users.

## Notes

- Demo messages, bookmarks, connections, joined communities, profile edits, and theme preferences use localStorage.
- A selected profile image is kept in memory for the current browser session.
- All assets are local to the project.
