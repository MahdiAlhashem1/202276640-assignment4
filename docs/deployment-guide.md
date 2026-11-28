# Deployment guide

## Required repository

Create a **public** GitHub repository named:

`202276640-mahdialhashem-assignment4`

The intended owner is `mahdialhashem1`, taken from the supplied Assignment 3 source. Creating or pushing to that account requires the student's authenticated GitHub connection. Do not treat an example URL as proof that the repository exists.

## Publish with GitHub Pages

1. Extract the project ZIP. Keep the AI evidence ZIP and conversations outside this folder.
2. Create the public repository with the exact name above. Leave GitHub's README and .gitignore initialization unchecked because both files are provided.
3. If you have Git installed, run the commands below from the extracted project folder. They prepare one honest initial import commit; later personal changes should use meaningful commits describing the real work.

```sh
git init -b main
git add .
git commit -m "Add personal portfolio, documentation, and presentation"
git remote add origin https://github.com/mahdialhashem1/202276640-mahdialhashem-assignment4.git
git push -u origin main
```

4. In GitHub, open **Settings → Pages → Build and deployment** and choose **GitHub Actions** as the source.
5. Open **Actions**, choose **Deploy portfolio to GitHub Pages**, and run the workflow if the first push happened before Pages was enabled.
6. Wait for both build and deploy jobs to succeed. Copy the URL shown by the deployment job.
7. Open that URL in a signed-out browser and verify search, the calculator, theme, assets, and repository links.
8. Put the actual repository and live links in `docs/submission-checklist.md` and the README.

Expected URL shape after a successful deployment:

`https://mahdialhashem1.github.io/202276640-mahdialhashem-assignment4/`

This is an expected address, not a deployment receipt. All asset links are relative, so the project works under this subpath.

### Browser upload alternative

If Git is unavailable, use GitHub's **Add file → Upload files** to upload the contents of the project folder. Keep directories intact. The workflow under `.github/workflows/pages.yml` may need to be created through GitHub's file editor if your file picker hides dot directories. A video over GitHub's browser upload size limit can be uploaded through Git or hosted in the presentation destination allowed by your instructor; record the actual location.

## Hosting already prepared by the assistant

The working copy also contains a hosting manifest for the portfolio preview. The final checklist records its verified status. That deployment does not create the required public GitHub repository. The GitHub Pages workflow is independent of that manifest.

## Before any public upload

Only commit project files and presentation materials. The `.gitignore` excludes conversations, intermediate evidence artifacts, the AI evidence ZIP, local logs and environment files. Do not add credentials, private conversations, private screenshots, or other people's personal information.

## If a check fails

- Run `npm test` and `npm run check` locally.
- Ensure Node.js 22+ is available in the workflow.
- Confirm the default branch is `main` or change the workflow trigger to match.
- Confirm Pages uses GitHub Actions and the repository's Actions policy permits the official actions used.
- For missing assets, preserve capitalization and the `assets/images` directory.
