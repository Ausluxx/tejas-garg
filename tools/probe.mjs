// Evaluate an expression in a page:  node tools/probe.mjs index.html 1440 900 "expression"
import { launch, serve } from "./browser.mjs";
const [page, w, h, expr] = process.argv.slice(2);
const srv = await serve(); const b = await launch();
setTimeout(() => { b.close(); srv.close(); process.exit(2); }, 60000);
await b.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await b.size(+w, +h); await b.go(srv.url + page);
try { console.log(JSON.stringify(await b.ev(expr), null, 1)); } catch (e) { console.log("ERR", e.message); }
b.close(); srv.close(); process.exit(0);
