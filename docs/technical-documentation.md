# Technical documentation

## Scope

This application is a static personal portfolio. It demonstrates semantic HTML, responsive CSS, JavaScript modules, DOM events, array processing, local storage, asynchronous API use, form validation, pure functions and automated tests. The subnet calculator is the creative feature. AI was used during development; the site does not claim to run an AI model or chatbot.

## Architecture

| File | Responsibility |
|---|---|
| `index.html` | Semantic page structure, forms, dialog, navigation and live regions |
| `css/styles.css` | Theme tokens, component styles, grid layouts and responsive breakpoints |
| `js/data.js` | Three curated project entries and their explanatory case studies |
| `js/core.js` | Pure filtering, subnet arithmetic, contact validation and safe repository URLs |
| `js/script.js` | State restoration, rendering, events, downloads and GitHub requests |
| `scripts/build.mjs` | Copies only public assets and documentation to `dist/` |
| `scripts/check.mjs` | Finds duplicate IDs, missing element references and broken local asset links |
| `tests/core.test.mjs` | Node tests for calculations, boundaries, validation and URL handling |

The browser imports `script.js`, which imports `data.js` and `core.js`. User events update state; pure functions derive results; renderers update the DOM. The only remote runtime service is GitHub's public repository API.

## Project data and state

Each project has an ID, title, category, level, rank, description, technologies, image, case-study notes and an action link. Content is edited in one file. Category, level, search, saved-only and sorting are combined before rendering. Filtering uses case-insensitive substring matching. Featured order uses rank; alphabetical sorting uses `localeCompare`. The source array is never sorted in place.

Persistent keys use the `mahdi-a4-` prefix:

| Key | Value |
|---|---|
| `theme` | `light` or `dark` |
| `filters` | Search query, valid category, level and sort values |
| `saved` | Unique known project IDs |
| `github-cache` | Public API response with retrieval timestamp |

All storage access is guarded. Restored values are validated. Invalid JSON falls back to defaults. Contact information is not written to storage. Saved-only is transient and resets after reload; the shortlist itself persists.

## Subnet algorithm

1. Parse four decimal octets and a prefix. Reject extra characters, out-of-range values and ambiguous leading zeros.
2. Convert IPv4 to an integer: `a*256^3 + b*256^2 + c*256 + d`.
3. Compute `blockSize = 2^(32-prefix)`.
4. Compute `network = floor(address/blockSize)*blockSize`.
5. Compute `last = network+blockSize-1` and `mask = 2^32-blockSize`.
6. Convert numeric values back to dotted decimal using division and modulo.
7. For /0–/30, usable hosts are `blockSize-2`. For /31 point-to-point and /32, use the whole block.

JavaScript numbers represent all relevant integers exactly. Arithmetic avoids signed bitwise shifts and the `1 << 32` trap at /0. Binary output pads each octet to eight bits and highlights exactly the prefix count. Special-purpose routing policies are outside scope.

## API integration and error handling

Endpoint: `https://api.github.com/users/mahdialhashem1/repos?sort=updated&per_page=18`.

The section triggers one initial request when near the viewport through `IntersectionObserver`, with a fallback for older browsers. `AbortController` enforces an eight-second timeout. Concurrent refreshes are blocked. Non-2xx responses and non-array JSON are treated as failures. The renderer filters forks, caps output at six, and accepts only HTTPS URLs with hostname `github.com`, no credentials or custom port, and a path owned by the expected user.

API text is inserted with `textContent`, not interpreted as HTML. API responses saved from earlier visits are clearly dated and labeled when used as a fallback. A failed request leaves navigation, filters, the lab and contact draft usable. There is no access token, secret, email service, application server or database.

## Accessibility and responsive behavior

- Landmarks, skip link, explicit labels and visible keyboard focus.
- Native `dialog.showModal()` for focus containment and Escape dismissal.
- `aria-pressed` for theme, bookmarks and Saved state.
- `aria-expanded` and `aria-controls` for the mobile menu.
- Announced result counts, validation messages and API status.
- Helpful field errors connected with `aria-describedby` and `aria-invalid`.
- A reduced-motion preference disables transitions and smooth scrolling.
- Responsive layouts at 1100, 800 and 580 CSS pixels. Small screens stack cards, the lab, and the contact form.
- Decorative SVG images have empty alt text; the hero illustration has a descriptive alternative.

## Performance

The app has no external runtime framework, font requests, package dependencies or analytics. Images are small local SVGs. Project images are lazy-loaded. The GitHub request is deferred until needed. Storage failures do not interrupt rendering. The GitHub feed is intentionally capped and contact drafts use temporary object URLs that are revoked after use.

## Security and privacy

User strings are rendered as text. Untrusted repository URLs are validated. External links use `noopener noreferrer`. Message fields are neither stored by the application nor transmitted. Download actions require user interaction. The local storage cache is a convenience rather than trusted input. A public GitHub API request still discloses standard connection metadata to GitHub.

## Limitations and future work

- The contact tool creates a draft; actual delivery needs a verified destination, backend validation, rate limiting and clear privacy terms.
- The project catalogue contains three focused entries. The intelligent-agents entry is coursework context; it does not publish coursework code or claim a deployed AI product.
- API results depend on network access, public repositories and GitHub limits. No persistent offline application shell is installed.
- Automated tests cover core logic, not all visual behavior. See the testing report for observed browser checks and remaining real-device testing.
- Future additions: IPv6 learning activities, more verified case studies, a contact service, and a server-side cache if traffic requires it.

## References

- [RFC 3021: /31 point-to-point addressing](https://www.rfc-editor.org/info/rfc3021/)
- [GitHub: custom workflows for Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [GitHub REST: list repositories for a user](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user)
