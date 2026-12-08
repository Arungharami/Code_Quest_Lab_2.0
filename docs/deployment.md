# Deployment

- **Vercel project:** `code-quest-lab-2` (team "Arun's projects"), framework Next.js, default build (`npm run build`) and install (`npm ci`) commands, root `/`.
- **Production branch:** `main` → https://code-quest-lab-2.vercel.app
- **Previews:** every push to another branch (for example `feature/code-quest-lab-v2`) gets a preview URL. Vercel Authentication protects previews (project setting: protect all deployments except custom/production domains).
- **Environment variables:** none required. `NEXT_PUBLIC_SITE_URL` may override the canonical URL used in the sitemap and metadata.
- **Caching:** static assets are content-hashed and cached by Vercel. Pages are static HTML.

## Release checklist
1. `npm ci && npm run lint && npm run typecheck && npm test && npm run validate:content && npm run build && npm run test:e2e`
2. Push the branch, open the Vercel preview, and click through every lab on desktop and a phone.
3. Get the author's approval, then merge to `main`.
4. After production is live: `SITE_URL=https://code-quest-lab-2.vercel.app OUT=<private>/qr npm run verify:qr`, then scan-test the printed QR codes on a real phone.

## Rollback
Use Vercel's "Promote" on the previous production deployment (instant), or revert the merge commit on `main`.
