# User guide

## Explore work

Use **Explore my work** or **Work** in the navigation. Type a title or technology in the search box. Category, level, and search combine: a project must satisfy every selected condition. Choose Featured, A to Z, or Z to A. **Reset filters** returns to the complete catalogue.

Press `/` while outside an input to jump to search. The shortcut is disabled while a project dialog is open.

**View project notes** opens a case study. Use Tab and Shift+Tab to move through its controls. Close it with **Close** or Escape. A link to the lab closes the dialog before navigating.

## Save and export

The bookmark button saves a project; press it again to remove it. **Saved** limits the results to your shortlist and shows the number of saved projects. Search and filters still apply in Saved mode. Download saved projects produces a plain-text file containing all saved projects, even if another filter currently hides one. With an empty shortlist, a message explains what to do.

## Theme and mobile navigation

Use **Light** to switch to the light theme, or **Dark** to return. On narrow screens, open **Menu** for navigation. Selecting a link closes the menu. Escape also closes it and returns focus to the menu button.

## Networking lab

Enter four decimal octets, a slash, and a prefix: `192.168.10.42/24`. Each octet must be 0–255 and the prefix 0–32. Leading zeros are rejected to avoid ambiguity.

| Result | Meaning |
|---|---|
| Network address | The beginning of the containing block |
| Subnet mask | The prefix written as dotted-decimal bits |
| Last address | The final address in the block |
| Usable hosts | Addressing capacity using ordinary, /31, or /32 rules |
| Usable range | First and last assignable addresses under those rules |
| Address in binary | Highlighted network bits followed by host bits |

For ordinary /0–/30 networks, network and broadcast addresses are excluded from the usable range. For a /31 point-to-point link, both endpoint addresses count. A /32 identifies one host. This is an educational calculator; the count does not claim that reserved or special-purpose addresses are publicly routable.

Try the example buttons. Invalid input shows a helpful message and retains the **last valid result**, identified in the error text. Nothing is calculated from invalid input.

## GitHub feed

The GitHub section loads on approach to avoid delaying initial rendering. It displays up to six public, non-fork repositories for `mahdialhashem1`. Use **Refresh repositories** to retry. If the API fails, an explicitly labeled previously saved response may be shown; without a cache, use the direct GitHub profile link. Private repositories and access tokens are never requested.

## Contact draft

Enter your name, email, and a 10–3,000-character message. **Download message draft** validates the fields and downloads a local text file. It does not deliver email. Share the draft yourself through a verified channel. This avoids promising message delivery without a configured backend or verified recipient address.

## Privacy and local storage

Only preferences, project IDs, and public GitHub cache data are saved locally. The form does not save its fields. Browser-managed autofill is independent of this application. Use browser site-data settings to clear stored preferences. If storage is blocked, controls continue working for the current visit. GitHub receives the normal network metadata associated with its API request.

## Troubleshooting

| Problem | What to do |
|---|---|
| Projects or lab do not update | Serve the folder over HTTP and enable JavaScript |
| Changes do not persist | Check browser storage settings; private browsing may restrict storage |
| GitHub cannot load | Retry later or open the profile; the API can be offline or rate limited |
| No projects match | Reset filters or turn off Saved |
| Download does not appear | Check the browser's downloads list and download permissions |
| Subnet input is rejected | Check octets, prefix, slash, and leading zeros |
