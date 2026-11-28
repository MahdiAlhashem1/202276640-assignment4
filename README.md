# Mahdi Al Hashem | Personal Web Application

**Student:** Mahdi Al Hashem · **ID:** 202276640 · **Assignment:** 4

A personal portfolio built with HTML, CSS, and JavaScript. Explore project case studies, filter and save a shortlist, load public GitHub repositories, and experiment with an IPv4 subnet calculator. It extends the supplied Assignment 3 portfolio with a finished interface, accessibility improvements, tested calculation logic, and presentation materials.

## Run locally

Requirements: a modern browser and an HTTP server. Node.js 22+ is recommended for the optional checks. There are no package dependencies to install.

1. Extract this project, then open a terminal in its folder.
2. Run `python3 -m http.server 8000` (Windows: `py -m http.server 8000`).
3. Visit `http://localhost:8000`.

VS Code Live Server is another option. Use HTTP, because browsers restrict JavaScript module loading from `file://`.

```sh
npm test
npm run check
npm run build
```

The build copies public files into `dist/`. Python's server is for local development only.

## What you can do

- Search projects, combine category and level filters, and sort by name or featured order.
- Open keyboard-accessible case studies using native dialogs.
- Bookmark projects, show only saved projects, and download a text shortlist.
- Switch between light and dark themes. Theme, filters, and bookmarks survive refresh when local storage is available.
- Calculate IPv4 subnets, including /0, /31 point-to-point links, and /32 host addresses.
- Read the latest public GitHub repositories, refresh the feed, and see a helpful fallback when the API is unavailable.
- Validate and download a contact message draft. **The form does not send messages.** Names, emails, and messages are not stored or transmitted by the form.
- Navigate on a phone, use keyboard focus and skip links, or enable reduced motion.

## Structure

```text
202276640-mahdialhashem-assignment4/
├── index.html
├── css/styles.css
├── js/
│   ├── core.js                 # Pure filtering, validation, subnet, URL logic
│   ├── data.js                 # Editable project case studies
│   └── script.js               # Browser interactions and API integration
├── assets/images/              # Small original SVG illustrations
├── docs/
│   ├── technical-documentation.md
│   ├── user-guide.md
│   ├── testing-report.md
│   ├── deployment-guide.md
│   ├── code-walkthrough.md
│   ├── submission-checklist.md
│   └── ai-usage-report.md
├── presentation/
│   ├── slides.pdf              # PDF converted from the supplied PowerPoint
│   ├── slides.pptx             # Supplied PowerPoint, unchanged
│   ├── demo-video.mp4          # Supplied recording, unchanged
│   ├── presentation-script.md # Reference speaking script
│   └── slides-source.md
├── scripts/                    # Build and structural checks
├── tests/core.test.mjs
└── .github/workflows/pages.yml
```

## Deployment

See [the deployment guide](docs/deployment-guide.md). The required GitHub repository name is **`202276640-mahdialhashem-assignment4`**. A ready-to-run GitHub Pages workflow is included. The actual live address and current deployment status are recorded in [the submission checklist](docs/submission-checklist.md).

## Documentation and presentation

- [User guide](docs/user-guide.md): controls, shortcuts, storage, troubleshooting.
- [Technical documentation](docs/technical-documentation.md): architecture, data, algorithms and limitations.
- [Testing report](docs/testing-report.md): actual checks and remaining compatibility checks.
- [Code walkthrough](docs/code-walkthrough.md): explanations and presentation practice questions.
- [Presentation script](presentation/presentation-script.md): a timed walkthrough to rehearse and adapt.
- `presentation/slides.pdf`: nine-slide PDF converted from Mahdi's supplied PowerPoint.
- `presentation/slides.pptx`: the supplied PowerPoint file, copied unchanged.
- `presentation/demo-video.mp4`: Mahdi's supplied recording, copied unchanged.

**Recording duration:** 7 minutes 7.53 seconds (about 7:08). The brief requires 5–7 minutes. Shorten the recording by at least 8 seconds before the final submission, then replace `presentation/demo-video.mp4`.

## AI use and student review

**AI conversation C01:** [https://chatgpt.com/share/e/6b0af521-0580-83eb-9315-e1ea5ab07f7f](https://chatgpt.com/share/e/6b0af521-0580-83eb-9315-e1ea5ab07f7f)

ChatGPT assisted with the application, documentation and presentation materials in this conversation. See `docs/ai-usage-report.md` for the single-conversation usage log and declaration.

Before submitting, review and personalize the work, add the complete unedited export of C01 to the separate evidence ZIP, and confirm the declaration. Keep conversation evidence outside the public repository.
