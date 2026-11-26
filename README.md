# HeyHome LLC

A Next.js App Router site for [heyhomeusa.com](https://heyhomeusa.com), built with TypeScript, Tailwind CSS, and Lucide React. Production builds export static pages and assets for edge delivery.

## Local development

Use Node.js 22 and npm from the repository root.

```sh
npm install
npm run dev
npm run build
```

The dev server runs at [localhost:3000](http://localhost:3000). The production build writes the static site to `out/`. Serve that directory with a static HTTP server to preview the production output. The contact form opens a draft in the visitor’s email client addressed to `admin@heyhomeusa.com`.

## Project structure

- `app/` contains the landing page, legal pages, shared layout, styles, robots file, and sitemap.
- `components/` contains the shared navigation, contact form, and legal layout.
- `public/` contains the hero artwork and social sharing image.
- `next.config.ts` enables the static export. `tailwind.config.ts` defines the theme and scans the app and component files.

## Deploy on Vercel

1. Import [heyhomeusa-collab/heyhomeusa.com](https://github.com/heyhomeusa-collab/heyhomeusa.com) into Vercel.
2. Keep **Next.js** as the framework preset, **22.x** as the Node.js version, and the repository root as the root directory. Keep the default build settings. Use `main` as the production branch.
3. Deploy, then add `heyhomeusa.com` under the project’s Domains settings and apply the DNS records Vercel provides. The sitemap and metadata use this canonical domain.

## Search and app verification

- For a Google Search Console URL-prefix property, set `GOOGLE_SITE_VERIFICATION` to the public HTML tag content in the Vercel project’s build environment and redeploy. The value appears in the page metadata. For a Domain property, use the DNS method provided by Search Console. [Google verification instructions](https://support.google.com/webmasters/answer/9008080)
- For App Store Connect, use `https://heyhomeusa.com/privacy/` as the Privacy Policy URL, link it from the app, and align the app’s privacy disclosures with its actual data handling, including its SDKs. [Apple app privacy instructions](https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy)
- Apple domain verification depends on the Apple service. If it provides a public association file, place the unmodified file under `public/.well-known/` using the filename specified by Apple, redeploy, and verify the URL in that service. Store signing keys and account credentials outside this repository.
