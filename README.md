# VISA UCR

[Visit the website](https://visaucr.com) for the Vietnamese International Student Association at UC Riverside.

## Local development

Use Node.js 22 and npm. Run these commands from the repository root.

```sh
npm ci
node scripts/setup-photos.mjs
npm run dev
```

Open [localhost:3000](http://localhost:3000). The photo setup downloads the public web versions from visaucr.com into the ignored public/club-preview folder. Keep private media, credentials and member information out of Git. No API keys are required.

## Editing

- Edit English and Vietnamese copy together in `app/content.ts` and event stories in `app/events.ts`.
- The homepage and membership form link are in `app/page.tsx`. The event reader is in `app/Collections.tsx`.
- The campus scene is in `app/campus/`. Keep the camera reversible, other entrances one-time and reduced-motion fallbacks intact.

## Checks

```sh
npm run lint
npm run typecheck
npm run build -- --webpack
npm run start -- -p 3253
```

With the server running, use a second terminal to run `npm test` and `node scripts/check-motion.mjs`. Both use installed Google Chrome. Check both languages and phone layouts before opening a pull request.

Production deployment is managed separately. Pushing a commit does not publish the website.
