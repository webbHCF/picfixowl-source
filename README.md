# PicFixOwl

Drop it. Fixed. — free in-browser image tools for people who don't know Photoshop. No sign-up, no uploads, no watermark.

Status: v0.1.29. This is the public corresponding-source repository (AGPL-3.0-only).

Build: `node scripts/generate.mjs` (canonical picfixowl.com) / `SITE_URL=https://example.pages.dev node scripts/generate.mjs` (preview, noindex). Note: binary icon/OG assets are not included in this text snapshot; regenerate them from brand/logo.svg before a production build. Tests: `npm test`, `npm run seo-audit`, `npm run test:e2e`.

## Licence

PicFixOwl is free software under the GNU Affero General Public License v3.0
(AGPL-3.0-only) — see LICENSE. Third-party components (IMG.LY
@imgly/background-removal AGPL-3.0; heic2any MIT with libheif/libde265
LGPL-3.0) are listed in THIRD_PARTY_NOTICES.md. Corresponding source for each
released version is tagged in the public source repository
(https://github.com/webbHCF/picfixowl-source), synced for every production version.
