# Google Ads HTML5 Units (Starter Pack)

This folder contains editable HTML5 banner units with common Google Ads display sizes.

## Included sizes
- 300x250 (`ad-300x250.html`)
- 336x280 (`ad-336x280.html`)
- 728x90 (`ad-728x90.html`)
- 160x600 (`ad-160x600.html`)
- 300x600 (`ad-300x600.html`)
- 320x50 (`ad-320x50.html`)

## Features
- `clickTag` support
- Fully self-contained HTML (no external assets)
- Lightweight CSS animation
- Easy text/color customization

## Customize
In each file, edit:
- Headline text (`Boost Your Workflow`)
- Body copy (`Build faster with our all-in-one platform.`)
- CTA (`Start Free Trial`)
- Brand label (`YOUR BRAND`)
- URL fallback (`https://example.com`)

## clickTag behavior
- Google Ads usually injects `window.clickTag` at runtime.
- If not present, the unit falls back to `https://example.com`.

## Packaging for upload
Google Ads HTML5 assets are uploaded as ZIPs, usually one size per ZIP.

Suggested structure for each ZIP:
- `index.html` (rename one of these files to `index.html`)
- local images/fonts if you add them

## Notes
- Keep total ZIP size within Google Ads limits.
- Avoid remote scripts, remote fonts, and external CSS.
