// A tiny app for trying out Passify: no dependencies, one file.
const http = require("node:http");
const os = require("node:os");

const port = Number(process.env.PORT || 3000);
const message = process.env.MESSAGE || "Hello from Passify";
const version = process.env.APP_VERSION || "dev";
const started = new Date();
let hits = 0;

const page = () => `<!doctype html>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${message}</title>
<style>
  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0d0e10;color:#e6e7ea;font:15px/1.5 system-ui,sans-serif}
  main{padding:32px 36px;border:1px solid #1e2024;border-radius:14px;background:#111215;min-width:320px}
  h1{margin:0 0 16px;font-size:22px} dl{display:grid;grid-template-columns:auto 1fr;gap:6px 18px;margin:0}
  dt{color:#8b8f98} dd{margin:0;font-family:ui-monospace,monospace}
</style>
<main>
  <h1>${message}</h1>
  <dl>
    <dt>Version</dt><dd>${version}</dd>
    <dt>Container</dt><dd>${os.hostname()}</dd>
    <dt>Up since</dt><dd>${started.toISOString()}</dd>
    <dt>Requests</dt><dd>${hits}</dd>
  </dl>
</main>`;

http
  .createServer((req, res) => {
    if (req.url === "/health") {
      res.writeHead(200, { "content-type": "text/plain" });
      return res.end("ok");
    }
    hits++;
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(page());
  })
  .listen(port, () => console.log(`listening on :${port} (version ${version})`));

// Exit promptly on SIGTERM so deploys don't wait for the kill timeout.
process.on("SIGTERM", () => {
  console.log("SIGTERM received, shutting down");
  process.exit(0);
});
