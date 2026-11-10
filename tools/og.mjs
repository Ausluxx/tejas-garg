// Renders tools/og.html into assets/og.jpg (the 1200x630 image shown when the site is shared).
//   node tools/og.mjs
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { launch, serve, ROOT } from "./browser.mjs";
const srv = await serve(); const b = await launch();
setTimeout(() => { b.close(); srv.close(); process.exit(2); }, 60000);
await b.size(1200, 630, false); await b.go(srv.url + "tools/og.html", 600);
const r = await b.send("Page.captureScreenshot", { format: "jpeg", quality: 86 });
writeFileSync(join(ROOT, "assets", "og.jpg"), Buffer.from(r.data, "base64")); console.log("wrote assets/og.jpg");
b.close(); srv.close(); process.exit(0);
