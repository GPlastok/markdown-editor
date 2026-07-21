import { serve } from "bun";
import uiApp from "./views/index.html";
import { type Note } from "./types";
import { type User } from "./types";

console.log("Hello via Bun!");
console.log("Hello via Bun!");
console.log("Hello via Bun!");
console.log("Hello via Bun!");

const server = serve({
  routes: {
    // ** HTML imports **
    // Bundle & route index.html to "/". This uses HTMLRewriter to scan
    // the HTML for `<script>` and `<link>` tags, runs Bun's JavaScript
    // & CSS bundler on them, transpiles any TypeScript, JSX, and TSX,
    // downlevels CSS with Bun's CSS parser and serves the result.
    "/": uiApp,
  },
  // Enable development mode for:
  // - Detailed error messages
  // - Hot reloading (Bun v1.2.3+ required)
  development: true,
});
