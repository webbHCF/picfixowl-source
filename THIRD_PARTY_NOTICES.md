# Third-party notices — PicFixOwl

PicFixOwl itself is AGPL-3.0-only (see LICENSE.md). The components below are
loaded at runtime from CDNs, unmodified, and keep their own licences.

## @imgly/background-removal 1.7.0 — AGPL-3.0

- Copyright IMG.LY GmbH.
- Licence: GNU Affero General Public License v3.0
  (https://www.gnu.org/licenses/agpl-3.0.html).
- Source: https://github.com/imgly/background-removal-js
- How used: loaded unmodified from jsDelivr
  (`https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.7.0/+esm`) only
  on the Remove background tool; model/WASM assets are downloaded on first
  use from IMG.LY's CDN
  (`https://staticimgly.com/@imgly/background-removal-data/1.7.0/dist/`).
  Images are processed on the user's device and never uploaded.
- Attribution is shown on the tool page and on the site /licenses page.

## heic2any 0.0.4 — MIT (bundles libheif / libde265 — LGPL-3.0; gifshot — MIT)

- Copyright (c) 2020 Alex Corvi. Licence: MIT.
- Source: https://github.com/alexcorvi/heic2any
- How used: loaded unmodified from jsDelivr
  (`https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js`) only
  as a fallback when the browser cannot decode HEIC natively.
- The heic2any bundle embeds libheif and libde265, distributed under the GNU
  Lesser General Public License v3.0 (LGPL-3.0):
  https://github.com/strukturag/libheif and
  https://github.com/strukturag/libde265. It also bundles gifshot (MIT):
  https://github.com/yahoo/gifshot. The MIT licence of the heic2any wrapper
  does not relicense those embedded libraries.
- The unmodified CDN file can be replaced with a locally built modified
  version in accordance with the upstream licences.

## No other runtime dependencies

The rest of PicFixOwl is original code with no npm runtime dependencies
(see package.json). Advertising (Google AdSense) and analytics (Cloudflare
Web Analytics) are services, not bundled code, and are covered by the site
Privacy Policy.
