# Project memory

## Product intent & audience

- SkillSwap: social learning / hobby-sharing platform where users exchange skills and hobbies.
- Frontend-only deliverable: React + Vite app with mock data, localStorage persistence, and a downloadable ZIP output.
- Audience: general users seeking peer-to-peer skill exchange; expected fully functional, production-quality UI.

## Brand personality & voice

- Community-oriented, approachable, learning-focused (inferred from product concept).

## Visual design & UX direction

- Tailwind CSS with JSX, React hooks, lucide-react icons (per stack conventions; no extra UI/icon packages unless requested).
- Aesthetic expected: distinctive, non-cookie-cutter; polished enough for production.

## Decisions, constraints & rationale

- Mock data drives the app; user state persisted via localStorage (no real backend).
- Deliverable is a downloadable ZIP of the project.
- Debugging session: preview showed a Vite error overlay (reported mock-data `EOF`/`mkdir` error). On inspection the current files contained no such text; a fresh build validated the project state — no changes were needed. Diagnosis: stale error overlay/diagnostic, resolved by rebuild/reload.
- No destructive changes made during the fix; project state was preserved.

## Open questions & assumptions

- Assumption: localStorage is acceptable as the only persistence layer for now.
- Unverified: exact root cause of the original overlay (likely stale build state); if the overlay recurs, capture the actual error message from the current build.
- Unknown: whether real auth/backend is planned later or mock-only is the final scope.