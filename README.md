# Bhavishya T. · Full Stack Engineer

[Portfolio](https://bhavishyatr.github.io/) · [GitHub projects](https://bhavishyatr.github.io/projects/)

The two entry pages in `web/` share a React shell. Vite builds real HTML entry points for GitHub Pages so the Projects URL works on refresh. The curated public repository list in `web/projects/main.tsx` requires no credentials or API calls.

## Local development

Use Node 24 and npm. Run `npm ci` and `npm run dev`. Edit the source in `web/`, never the generated root HTML or assets.

## Review and regression checks

1. Start each change on a branch off the latest main. Keep one commit per pull request and leave it open for review.
2. Run `npm run build` for strict type checks and production output.
3. Install Chromium with `npx playwright install --with-deps chromium --only-shell` and run `npm test`. A compatible local Chromium binary can also be selected with CHROMIUM_PATH.
4. Run `npm run publishFiles` to refresh the generated root index, projects/index.html and assets/ for the existing GitHub Pages branch deployment. Reserve assets/ for generated files only. Include these files with the source changes in the same commit.

The AI-assisted Playwright cases in tests/ check timeline navigation, public project links, filtering, reloads, and both response orders in the simulator. Expected results are explicit, and no external AI service is called at test time. The mobile profile emulates a small touchscreen in Chromium.
