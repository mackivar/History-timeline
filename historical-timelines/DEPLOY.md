# Publish Online (GitHub Pages)

This project is configured to deploy from `historical-timelines/` using:
- `.github/workflows/deploy-pages.yml`

## 1. Create a GitHub repo and connect this local repo

```bash
git remote add origin https://github.com/<your-username>/<your-repo>.git
```

## 2. Commit and push

```bash
git add .
git commit -m "Set up historical timeline site and GitHub Pages deploy"
git push -u origin main
```

## 3. Enable Pages in GitHub

In your GitHub repo:
1. Open `Settings` -> `Pages`
2. Under `Build and deployment`, set `Source` to `GitHub Actions`

## 4. Wait for deploy

- Open `Actions` tab and wait for `Deploy Historical Timelines to GitHub Pages` to finish.
- Your live URL will be shown in the deploy job output.

Typical URL format:
`https://<your-username>.github.io/<your-repo>/`
