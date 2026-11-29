# Md Rezaul Hasan

Personal portfolio built with React and Vite. The client source is in [`client/`](./client/).

## Client deployment

The static site is published on [GitHub Pages](https://newsoftprod.github.io/md-rezaul-hasan/). GitHub Actions checks and builds the client, builds and scans a Docker image, then extracts the static files for Pages. The workflow adds a `404.html` fallback so routes also work when opened directly or refreshed.

Pull requests run checks and the image scan but do not publish or deploy. A push to `main` publishes the image and deploys the site if the checks and scan pass.

```mermaid
flowchart LR
    A["Push to main, pull request, manual, or weekly run"] --> B["Lint, tests, and client build"]
    B --> C["Build Docker image"]
    C --> D["Trivy vulnerability scan"]
    D --> E{"Push to main and scan passes?"}
    E -->|Yes| F["Publish image to Docker Hub"]
    F --> G["Extract static site and add 404.html"]
    G --> H["Deploy to GitHub Pages"]
    E -->|No| I["No publish or Pages deployment"]
```

## Backend
