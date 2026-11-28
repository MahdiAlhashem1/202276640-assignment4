# Testing report

**Date:** 2026-11-28

This file records only checks actually performed by the assistant. Student review and real-device testing are separate.

## Automated scope

The Node test suite checks typical and non-octet subnet boundaries; /0, /31 and /32 special cases; all 33 prefixes against boundary invariants; invalid input; combined project filters without source mutation; contact validation; and rejection of unsafe repository URLs.

`npm run check` checks duplicate HTML IDs, literal JavaScript element references, local HTML asset paths and project image paths. `npm run build` copies deployable assets. These are structural checks, not substitutes for a complete HTML validator or accessibility audit.

## Execution results

| Check | Observed result |
|---|---|
| `npm test` | 7 tests passed; 0 failures. Includes 99 address/prefix invariant combinations across all 33 prefixes. |
| `npm run check` | Passed: 61 unique IDs, literal script references, local links and project image paths. |
| `npm run build` | Passed: static output created in `dist/`. |
| Chromium desktop browser | Page loaded and both themes were visually inspected; no horizontal overflow in the observed desktop layout. |
| Search and combined filters | JavaScript search showed two entries; incompatible category/level selection showed the empty state; Reset restored three entries. |
| Dialog | Case study opened; Escape closed it and restored the page. |
| Saved projects | Bookmark count updated; Saved showed one card; shortlist download completed. |
| Persistence | The saved bookmark and light theme survived refresh. A search for `network` survived reload and returned one project. |
| Subnet UI | /24, /28, /31 and /32 results matched known examples. Invalid octet 300 showed an error while retaining the previous result. |
| GitHub live integration | Loaded three actual public repositories; Refresh loaded them again. |
| Contact validation | Empty submission showed three field errors. Valid demo data downloaded a local message draft. |
| Final supplied slides | Uploaded PowerPoint contains nine slides. A matching PDF export contains nine pages; layout review recorded during final packaging. |
| Final supplied video | 427.53 seconds (7:07.53), 1920×1080 H.264 with AAC audio. Copied byte-for-byte from the uploaded recording. Duration exceeds seven minutes by 7.53 seconds; shortening remains required. |

Runtime: Node.js 24.22.3. Browser verification used Chromium at a desktop viewport. Browser-extension metadata errors were observed; no application error was identified in those messages. Network-failure/cache fallback, denied local storage, a full screen-reader flow, and true phone viewports were not simulated in the browser; the relevant fallback logic was reviewed. This report does not claim Safari, Firefox or real-device tests have passed.

## Remaining compatibility checks

- Test Safari on an actual Apple device and Firefox on a real desktop.
- Check touch interaction, OS font scaling, and real screen-reader behavior.
- Check GitHub Pages from a signed-out browser after the authenticated repository deployment.
- Run a full accessibility audit if required by the instructor.

The assistant must not claim those checks have passed without running them.
