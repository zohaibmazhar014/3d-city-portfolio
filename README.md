# Digital City Portfolio

Immersive 3D developer portfolio. Edit the data files — do not invent personal statistics in the UI.

## Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Edit your profile

Primary config: `app/data/site.ts`

Replace every `[YOUR NAME]` / `[YOUR EMAIL]` placeholder before deploying.

Also edit:

- `app/data/projects.ts` — case studies, links, screenshots, real results only
- `app/data/skills.ts` — technology floors
- `app/data/experience.ts` — metro stations
- `app/data/services.ts` — service signs
- `app/data/codeSnippets.ts` — Code Lab examples
- `public/robots.txt` and `public/sitemap.xml` — replace `https://example.com`

## Scripts

- `npm run dev` — local server
- `npm run build` — production build
- `npm run preview` — preview production
- `npm run generate` — static generate

## Notes

- Night is the default city mode. Use **NIGHT → DAY** to shift the environment.
- Type `sudo` or the Konami code for the hidden layer.
- 3D is decorative. All content exists in semantic HTML.
- Contact submissions are staged in `sessionStorage` until you connect `app/utils/contact.ts` to a backend.
