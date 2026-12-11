# Daniel Burgoa · Software developer, data analyst & operations specialist

My bilingual (English/Spanish) Next.js portfolio, built as a static export. It has a violet portrait stage, a "where I can contribute" section for software, data and operations roles, 12 project case studies filterable by area, work history, and a downloadable CV. The language selector links to the same page in the other language.

## Edit the content

Everything lives in [`lib/content.ts`](lib/content.ts):

- `copy`: page text in both languages, including experience and education.
- `projects`: one entry per case study. Set `areas` (`software`, `data`, `operations`), `status` (`live`, `demo`, `dev`, `practice`) and, for projects in development, `updated` and a `log` of milestones. Each new project also needs an `art` kind in `components/visuals.tsx` or a screenshot.
- `skillGroups`, `focusAreas`, `moreProjects`: tools, the three role cards and smaller repositories.

## CV

The downloadable CV is generated from [`cv/resume.html`](cv/resume.html). Edit it, then run `npm run cv` to rebuild `public/daniel-burgoa-resume.pdf` (needs Chrome; set `CHROME_PATH` if it is not in the default macOS location).

## Scripts

```sh
npm run dev        # development server
npm run build      # static export to out/
npm run typecheck
npm test           # Playwright: navigation, filter, accessibility (axe), overflow at 320–1440 px
```

If Playwright's browsers are not installed, run the tests with your own Chrome: `PLAYWRIGHT_CHANNEL=chrome npm test`.

## Pending

- Add a blog functionality to keep the site up-to-date with all my updates.
