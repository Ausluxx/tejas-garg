// Local preview:  node tools/serve.mjs   then open the address it prints. Ctrl+C to stop.
// Binds to this computer only (127.0.0.1); nothing is reachable from the network.
import { serve } from "./browser.mjs";
const s = await serve(+(process.argv[2] || 4173));
console.log("Preview running at " + s.url + "  (Ctrl+C to stop)");
