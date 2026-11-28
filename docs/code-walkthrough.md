# Understand the code before presenting

This is a study guide. Reading it does not automatically establish that you understand the code. Run examples, make personal changes, and explain the results in your own words.

## Follow one interaction

When a visitor changes Category:

1. The `change` listener calls `updateFilters()` in `script.js`.
2. That function reads all filter controls into `state` and saves the persistent subset.
3. `renderProjects()` passes the catalogue, state and saved IDs to `filterProjects()`.
4. The pure function returns a new filtered and sorted array.
5. The renderer creates elements and replaces the old cards.

`filter()` selects entries; `sort()` orders the new result. `projects` stays unchanged. Search matches titles, descriptions and technologies case-insensitively.

## Explain the subnet example

Input: `10.0.0.18/28`.

- Host bits: `32 - 28 = 4`.
- Addresses per block: `2^4 = 16`.
- The last-octet blocks begin at 0, 16, 32, and so on.
- Address 18 belongs to the block 16–31.
- Network: `10.0.0.16`; broadcast/last: `10.0.0.31`.
- Usable range: `10.0.0.17`–`10.0.0.30`; usable hosts: 14.
- Mask: `255.255.255.240`.

The function uses the numeric value of the entire address, so it also works when the network boundary crosses octets. `/31` and `/32` use separate host-count rules. `/0` is handled correctly because arithmetic is used instead of JavaScript's signed shift operators.

## Explain asynchronous GitHub loading

`await fetch()` waits for the request without freezing the page. `response.ok` checks the HTTP status. `await response.json()` parses the body. `try/catch/finally` handles success, failure, and cleanup. A controller aborts slow requests after eight seconds. A flag avoids overlapping refreshes. API descriptions are assigned to `textContent`, which displays strings literally instead of executing HTML.

## Explain persistence and privacy

`localStorage` stores strings, so objects use `JSON.stringify()` and `JSON.parse()`. Reads and writes can fail, so they are inside `try/catch`. Restored values are checked against known options. Only preferences, known saved IDs and public repository data are saved. Contact fields are not stored by the app. A Blob and temporary object URL create a download without a server.

## Personal changes to make and record

Choose changes you can genuinely explain, for example:

- Rewrite About and a project case study in your own words.
- Add a verified project with its real source link.
- Adjust spacing or accent colors and check both themes.
- Add a subnet example with a network boundary you understand, then verify it by hand.

Record exactly what **you** changed and tested in the AI report. Do not claim the assistant's tests or edits as your own.

## Practice questions

| Question | What your answer should include |
|---|---|
| Why separate `core.js`? | Pure functions, independent tests, easier maintenance |
| Why not put user text in `innerHTML`? | HTML interpretation and injection risk; use `textContent` |
| Why can a filter produce zero projects? | Every active condition must match; empty state and reset |
| What happens when storage is blocked? | Defaults and current-visit state still work |
| Why does a /31 have two usable addresses? | Point-to-point convention, no separate network/broadcast endpoints |
| What happens if GitHub is down? | Abort/failed status, labeled cache or fallback, retry, profile link |
| Does contact submit an email? | No; it validates and downloads a local draft |
| Where is AI in the running app? | Development assistance, fully declared; no runtime AI service |
| What remains unimplemented? | Contact delivery, IPv6, additional verified project links |
