# DAYLO PWA

A mobile-first DAYLO starter that can be installed on an iPhone from Safari.

## Included
- Home dashboard with daily progress
- Add, complete and delete tasks
- Daily habit check-ins
- Local browser storage (`localStorage`)
- PWA manifest, app icons and offline cache
- No account or backend required for this starter

## Install on iPhone
1. Publish this folder to a public HTTPS host (GitHub Pages is a free option).
2. Open the published HTTPS address in Safari on your iPhone.
3. Tap Share → Add to Home Screen.
4. Keep "Open as Web App" enabled if shown, then tap Add.

## Important
A PWA needs to be served from an HTTPS website to be installed from Safari. iOS does not install a website folder directly from the Files app as a standalone app. The app data is stored locally in Safari/Web App storage on this device. Clearing website data can erase it.

## Publish with GitHub Pages using only iPhone
1. Create/sign in to GitHub in Safari.
2. Create a new public repository named `daylo`.
3. Upload the contents of this folder (not the ZIP itself) to the repository root.
4. Open repository Settings → Pages.
5. Under Build and deployment, select Deploy from a branch, choose `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. Open the generated HTTPS URL in Safari and Add to Home Screen.

No Replit or paid hosting is required for this static starter.
