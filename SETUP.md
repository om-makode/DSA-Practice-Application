# Setup: tasks to run on your PC

All the app code is already written. These are the steps that take time (installing packages, building), in order. Run them inside the project folder.

---

## 0. What you need on the PC
- **Node.js 20 or newer** (LTS). Check with `node -v`.
- **Git** (optional, for version history).
- On your Android phone: the **Expo Go** app from the Play Store (for development), **or** an Expo account if you want to build an installable APK (step 6).

Copy the whole `DSA-Tracker-App` folder to the PC. **Don't copy `node_modules`** if it ever exists; it gets recreated in step 1.

---

## 1. Install the base packages (~2–5 min)
```bash
npm install
```

## 2. Install the Expo modules the app uses (~1–2 min)
`npx expo install` picks the versions that match Expo SDK 58 and writes them into `package.json`.
```bash
npx expo install expo-sqlite expo-notifications expo-file-system expo-sharing expo-document-picker @expo/vector-icons
```

## 3. Install the test tools (~1 min)
```bash
npx expo install jest-expo jest @types/jest -- --save-dev
```

## 4. Check everything compiles and the tests pass
```bash
npm run typecheck     # TypeScript: should print nothing
npm test              # unit tests for the re-solve rules, plan, stats and backup
npm run lint          # the first run sets up ESLint; accept the prompt
npx expo-doctor       # checks package versions; follow its advice if it reports problems
```
If `typecheck` complains about route types (e.g. `/problem/[slug]`), run `npx expo start` once (it generates `.expo/types`), stop it, and run `npm run typecheck` again.

## 5. Run it on your Android phone (development)
```bash
npx expo start
```
- Phone and PC on the **same Wi-Fi**.
- Open **Expo Go** on the phone → scan the QR code in the terminal.
- If the phone can't connect, try `npx expo start --tunnel`.

Everything works in Expo Go: database, notifications (local), backup export/import.

## 6. Build an installable APK (so you don't need the PC running)
Builds in Expo's cloud (free tier is enough). Takes ~10–20 minutes the first time.
```bash
npx eas-cli@latest login
npx eas-cli@latest build:configure      # accept defaults; eas.json already exists
npx eas-cli@latest build -p android --profile preview
```
When it finishes, open the link it prints **on your phone**, download the `.apk` and install it (allow "install unknown apps" for your browser when asked).

After installing: open **More → Settings**, set your **start date**, and turn on the **daily reminder**. Check that a reminder notification arrives at the chosen time.

---

## Updating the problem lists later
The app's problems, topics, weeks, templates and guides come from the Markdown plan in `content/plan/`. The generated file `src/content/generated/content.json` is already included.

If you edit the plan files:
```bash
# copy edited files from your DSA-Mastery-Plan folder (default: ../DSA-Mastery-Plan) and rebuild
npm run content:sync
# or, if you edited content/plan/ directly
npm run content
```
Your progress is stored by problem slug (e.g. `two-sum`), so it survives edits to the sheets. Rebuild the APK (step 6) to get the new content on your phone, or keep using Expo Go during development.

---

## Before you rely on it daily
- Export a backup (More → Backup & restore) and save it somewhere safe (Google Drive). Do this weekly; the app reminds you on the Today screen.
- If you reinstall the app or change phones: install, then **Import backup**.

## Troubleshooting
| Problem | Fix |
|---|---|
| `npx expo install` says a version is incompatible | `npx expo install --fix` |
| Metro bundler error after installing packages | `npx expo start -c` (clears the cache) |
| Notifications don't appear | Phone Settings → Apps → DSA Mastery Tracker (or Expo Go) → Notifications → allow. Some phones also need battery optimisation turned off for the app |
| Tests fail with "Cannot find module 'jest-expo'" | Run step 3 |
