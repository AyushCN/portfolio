# Portfolio evidence

## API Sandbox Links

The two app screenshots come from the local api-sandbox-links-dnsexit-work checkout. Both are PNG crops at the original pixel density. Coordinates below use the top-left corner of the 1920 × 993 source. The portfolio applies grayscale in the gallery and shows the original colors in the viewer.

| Bundled asset | Repository source | Origin | Size | View |
| --- | --- | --- | --- | --- |
| dashboard.png | tmp/branding-login.png | 320, 87 | 1320 × 690 | Signed-in sandbox dashboard, captured during development |
| repositories.png | tmp/mbr-check/evidence/dark.png | 320, 249 | 1320 × 460 | Project repositories before linking a repository |

Both crops were compared pixel by pixel against the source regions. The dashboard numbers describe that development session only. The cropped files exclude browser chrome, hostnames, project names and sandbox IDs.

The working tree at review time included local changes on top of 61e372d. The log subscription excerpt comes from `frontend/app/(main)/sandboxes/[id]/page.tsx`, with common indentation removed. The build description follows `backend/internal/orchestrator/builder_resolver.go`, the project README and the architecture guide. The two local sandbox checkouts share a Git remote and represent one project. The development repository is linked from the same case study.

## Illustrations

The workstation is an original SVG illustration linking to Ayush’s Fedora and KDE notes. It depicts a terminal and makes no hardware claim. The railway image is concept art. The startup and planned features are documented separately. Other project visuals are illustrative examples in Blueprint.jsx. No live telemetry or user statistics are displayed by the portfolio.

## Checks

Run `npm run build` to build the static site and standalone HTML file. Run `npm test` for server rendering, internal navigation, identity checks, image dimensions and motion geometry. The React app has no backend dependency.
