# passify-demo-public

A one-file Node app for trying out Passify deploys from a public repository.

In Passify: **New service → App from GitHub**, repository `szydlovski/passify-demo-public`, port `3000`.

| Variable | Effect |
| --- | --- |
| `MESSAGE` | The heading on the page |
| `APP_VERSION` | Shown on the page (also a build arg) |

`/health` answers `ok`. Every push to `main` redeploys it when auto-deploy is on.
