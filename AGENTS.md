# Знай-гуляй — iOS app

- Build for iPhone first with React Native, Expo and TypeScript. Use SQLite for offline routes and progress, and Supabase for accounts, completed-walk sync and private diary photos.
- Walking uses ordered stops and text directions. Open points in external Yandex Maps; do not embed a map, request location, track GPS or measure distance.
- Play a downloaded route offline and keep the walk pinned to its downloaded route version. Save progress locally before syncing. Retrying a submission or syncing a completed walk must not duplicate points or diary entries.
- Optional branch tasks use AI to assess text relevance or whether a photo contains the requested object or scene. Rejection, an inconclusive result, or a failed check never blocks finishing. Confirm the scoring rule for inconclusive results before implementing it. Send only task submissions to the checker; keep raw submissions, diary text and diary photos out of analytics and logs.
- [Editorial content](https://github.com/ux6design/cms) lives in the separate Pages CMS repo. Treat a published route snapshot as the app's input, not GitHub or the editor API. Coordinate changes to route fields or IDs across both repos. Do not put player data in the content repo.

## Testing

- Add focused regression tests for changes to walk progression, scoring and sync. Cover the relevant failure path: restoring offline progress after restart, continuing after a failed AI check, or retrying without duplicating points or diary entries.
- For a walkthrough or sync change, verify the affected flow on an iPhone, including restart or lost connectivity where applicable.
- Run the configured tests, type check and lint before handing off code changes. Report any checks you could not run. The app scaffold and check scripts are not in this repo yet.

## Code style

- Use strict TypeScript. Validate route snapshots and service responses at the boundary, then pass typed data into app logic.
- Keep screens focused on rendering and user input. Keep walk progression and scoring independent of React Native, and put SQLite, Supabase and AI calls in their service modules.
- Follow the repository's lint and formatter configuration once it exists; keep formatting changes scoped to the code you touch.

## Git naming

- Branches: use `<type>/<short-description>` with a lowercase, hyphen-separated description, e.g. `feat/offline-walk` or `fix/sync-duplicates`.
- Commits: use Conventional Commits (`<type>(<optional-scope>): <summary>`). Start the summary with a verb, e.g. `feat(walk): restore offline progress` or `docs: document Git naming`.
- Use `feat` for features, `fix` for bugs, `docs` for documentation, `test` for test-only changes, `refactor` for behavior-preserving changes, and `chore` for maintenance.
