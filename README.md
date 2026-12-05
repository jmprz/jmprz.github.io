# John Matthew Perez — Portfolio 2.0

Material You inspired software development portfolio. React 18, TypeScript, Vite, Tailwind CSS, React Icons, and Lucide. Hosted at https://jmprz.github.io/. No automatic deployment.

## Local development

Use Node.js **22.12 or newer**, preferably Node 22 LTS.

```sh
npm ci
npm run dev
```

Open the Vite URL (normally http://127.0.0.1:5173). `npm start` is an alias. After building, `npm run preview` serves production output on port 4173.

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

Production output: `dist/`. Tests use Vitest, jsdom, and Testing Library; every contact request is mocked.

## Structure

```text
src/
  assets/           original photographs and retained original SVG
  components/       navbar, theme, cards, skills, form, footer
  data/             typed profile, experience, projects, achievements, skills
  hooks/            useTheme
  sections/         hero, about, experience, projects, achievements, skills, contact
  test/             content and interaction tests
  types/            shared portfolio interfaces
  App.tsx           single-page composition
  main.tsx          entry point
  index.css         semantic theme tokens and responsive layout
public/
  images/projects/  reviewed WebP screenshot copies
  thumbnail/        preserved originals; excluded from production
  icons/            preserved legacy PNGs; excluded from production
index.html          SEO metadata and pre-render theme initialization
vite.config.ts      root hosting and reviewed production asset allowlist
```

Content lives in `src/data/`. Project `image`, `imageAlt`, and `demo` are optional. Unavailable/failed images show a neutral identity panel, never a fabricated application interface. Add demos only after verification.

Theme control cycles System → Light → Dark → System, follows OS changes in system mode, and persists `portfolio-theme`. An inline initialization prevents theme flashing. Storage failure is handled. Reduced motion disables smooth scrolling and spinner animation.

## Project thumbnails and skill icons

All eight projects use actual supplied screenshots at `/images/projects/<project-id>/overview.webp`, centralized in `src/data/projects.ts`. Seven replacement PNGs were converted using the existing temporary Pillow utility, WebP quality 90, maximum width 1600, no upscaling, and proportional resizing. They are 1600 x 900. SeekNFind remains unchanged at 960 x 540; COMSA-NOW was refreshed from its newly supplied PNG. All source PNGs are preserved in their original locations; production omits these duplicate root-level PNGs and includes the optimized WebPs.

| Project ID / directory | Original bytes | WebP bytes | Status |
| --- | ---: | ---: | --- |
| `lmms-ccs/overview.webp` | 153,200 | 21,236 | Converted from PNG |
| `wds/overview.webp` | 112,119 | 24,430 | Converted from PNG |
| `sop-alumni/overview.webp` | 88,392 | 19,672 | Converted from PNG |
| `petspector/overview.webp` | 215,687 | 29,088 | Converted from PNG |
| `comsa-tracker/overview.webp` | 159,174 | 40,160 | Converted from PNG |
| `fintrack/overview.webp` | 162,604 | 35,954 | Converted from PNG |
| `comsa-now/overview.webp` | 640,680 | 52,924 | Converted from PNG |
| `seeknfind/overview.webp` | 23,548 | 23,548 | Retained unchanged |

Every row above is under `public/images/projects/`; the browser path omits `public`. Source `lmms.png` maps to `lmms-ccs/overview.webp`; the remaining new PNG basenames match their project directory names. Replace a preview by updating the optimized file and descriptive `imageAlt` in the data if necessary. Frames use a consistent 16:9 ratio, tonal backgrounds, and `object-fit: contain` to avoid cropping or distortion. Below-the-fold images are lazy loaded. Missing/failed images retain the existing accessible fallback and recover when the source URL changes.

All 32 skill chips retain their text labels and now render monochromatic 17px SVGs. Added Java (FaJava), VS Code (VscVscode), REST APIs (Network), Machine Learning (BrainCircuit), and AI/ML API Integration (Workflow). Existing Simple Icons remain in place. React Icons and Lucide work through the shared SkillChip, with CodeXml as its reusable fallback. No icon dependency or external image request was added.

Resume/certificate hosting remains on Google Drive; this thumbnail refinement does not change document handling or sharing URLs.

The production asset plugin publishes only reviewed image files in `public/images/`, `favicon.svg`, `robots.txt`, and imported source image assets. Keep reviewed public directories free of private data. Legacy thumbnail/icon directories and unused old logos are not copied to `dist/`. PDF copying and local document detection have been removed. PDF files and former local document directories are ignored by Git; do not place documents in any source or public directory or force-add them.

## Content sources and verification

The supplied brief is the source for profile, experience, education, skills, and achievements. Skills indicate experience, not expert proficiency. No metrics or individual project contributions were invented.

Checked December 5, 2026:

- [WDS README](https://github.com/jmprz/Web-Development-Services) confirms dashboard, requests, reminders, alerts, and PDF export. It lists Tailwind CSS and Alpine.js rather than Bootstrap, so project chips follow the repository. Individual code paths were not audited.
- [SOP-Alumni](https://github.com/jmprz/SOP-Alumni), [COMSA-NOW](https://github.com/jmprz/COMSA-NOW), [FinTrack](https://github.com/jmprz/fintrack_php), and [SeekNFind](https://github.com/jmprz/seeknfind) were accessible through web lookup.
- LMMS-CCS, PetSpector, COMSA-Tracker, and the COMSA-NOW demo could not be verified with the web tool. This does not establish that they are broken or private. Provided repository links remain; no unverified demo is displayed.
- LMMS modules and ML functionality were not source verified. Its scope disclosure explicitly qualifies implementation and identifies risk detection/recommendations as intended research capabilities.
- BioTelemetry appears only under the NASA achievement. Noteist, design galleries, multimedia skills, and nonprofessional social links are no longer displayed.
- No social sharing image is invented. Open Graph title, description, type, and URL are configured.

The original Formspree endpoint `https://formspree.io/f/xrbylbjr` is retained, with validation, associated labels, focus, status announcements, duplicate prevention, timeout, and error handling. Actual delivery depends on Formspree configuration; no real test messages were sent.

## GitHub Pages deployment — when you choose

1. Review assets/content, run the checks above, and complete browser QA.
2. Run `npm run deploy`. `predeploy` builds first; gh-pages publishes only `dist/` to the remote `gh-pages` branch. This command pushes to GitHub.
3. In repository Settings → Pages, choose Deploy from a branch, select `gh-pages` and `/ (root)`, then save.
4. Verify https://jmprz.github.io/ after GitHub finishes publication.

Vite `base: '/'` targets this user site. There are no client routes requiring a fallback. No automatic deployment workflow was introduced. Git history remains intact; no commit, push, or deployment was performed.

## Resume and certificate documents on Google Drive

Documents are viewed externally in a new tab, never downloaded automatically or embedded. The existing Material You buttons and achievement cards remain in place. All unavailable document URLs are explicitly `undefined`; no placeholder actions appear.

| Document | Configuration location | Field |
| --- | --- | --- |
| Resume | `src/data/profile.ts` > `profile` | `resumeGoogleDriveUrl` |
| TOPCIT certificate | `src/data/achievements.ts` > TOPCIT 2026 | `certificateUrl` |
| NASA certificate | `src/data/achievements.ts` > NASA International Space Apps Challenge 2026 | `certificateUrl` |
| NDC certificate | `src/data/achievements.ts` > NDC Breaking Enigma 2025 Hackathon | `certificateUrl` |

1. Prepare a sanitized PDF outside the repository. Remove birth dates, certificate numbers, QR codes, barcodes, private phone numbers, hidden layers, and sensitive metadata. Redact the actual content rather than covering it visually. Upload only this reviewed copy to Google Drive using **New > File upload**.
2. Open **Share** on the file. Set **General access > Anyone with the link** and choose **Viewer**, then save/copy the link. Some organization accounts restrict public sharing; use a permitted account if needed. See [Google Drive sharing help](https://support.google.com/drive/answer/7166529?hl=en).
3. Replace the relevant `undefined` field in the table above with the real quoted viewing URL. The accepted shape is `https://drive.google.com/file/d/<actual-file-id>/view`; sharing query parameters such as `usp=sharing` and `resourcekey` are supported. This shape is documentation, not a usable link. Do not invent an ID or reuse test fixtures.
4. Open the copied URL in an incognito/private browser without signing in. Confirm the correct sanitized document is visible without a permission request. Then run the portfolio and confirm its action opens the same document separately. Restart/rebuild the portfolio after configuration changes.
5. To update a PDF while keeping its file ID and sharing URL, select the **existing file** in Drive, then **More > File information > Manage versions > Upload new version**. Upload the new sanitized PDF rather than creating a separate file. Recheck the existing URL in incognito. See [Google Drive file-version help](https://support.google.com/drive/answer/2409045?hl=en). If only the file contents change, the portfolio URL configuration does not need an update.

The resume action is **View Resume**, with FileText and ArrowUpRight icons and an outlined pill. Certificate actions remain **View Certificate**, with the same icons in compact tonal pills. Anchors use `target="_blank"`, `rel="noopener noreferrer"`, descriptive labels announcing a new tab, and existing visible keyboard focus styles. Missing, malformed, insecure, credential-bearing, non-Drive, folder, and edit URLs are rejected. Validation checks the exact Drive hostname and file-view path; it cannot confirm a file exists or has public permissions.

Achievement content and priority are preserved. `issuingOrganization`, `score`, `detail`, and optional `credentialVerificationUrl` remain supported. Add verification only when an official issuer's HTTPS verification page is confirmed; it may appear independently of the certificate. The exact issuer remains unset until confirmed. Verification links use separate HTTPS validation because official issuers do not necessarily use Drive.

Optional `certificateThumbnail` still accepts an existing, deliberately redacted image under `public/images/achievements/` (WebP/PNG/JPG). It is displayed only alongside a valid certificate link, loaded lazily, and hidden if loading fails. No document viewer, iframe, modal, or automatic PDF preview is used. Keep originals and PDFs out of the repository; only reviewed thumbnail images belong in public assets.

Public document availability and Google Drive permissions must be checked for configured links using the incognito steps above. Automated tests isolate synthetic fixture URLs without changing your saved configuration and make no document network requests.

See [IMPLEMENTATION.md](IMPLEMENTATION.md) for audit findings, dependency/file changes, actual validation, and remaining QA.
