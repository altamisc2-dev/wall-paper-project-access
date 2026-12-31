# Wall Theory Studio website

The website for [walltheorystudio.com](https://www.walltheorystudio.com): wallpaper and mural installation in Brevard County, Florida.

## What's here

- `site/`: the whole website. `index.html` holds the page, styles and scripts; `images/` holds the photos. There is no build step.
- `tests/wall-preview.js`: a phone-size check of the "See it on your wall" tool.

## See it on your wall

Visitors add a photo of their room, mark the wall's corners, pick a design or upload their own wallpaper, and compare before and after. Everything runs in the visitor's browser. Photos are not uploaded anywhere.

The page has to be opened through a web server for the sample room to work:

    python3 -m http.server --directory site

## Putting changes live

The site is hosted on Cloudflare, in the `walltheorystudio` Worker. Pushing to this repository does not update it. Upload the contents of `site/` as a new deployment.
