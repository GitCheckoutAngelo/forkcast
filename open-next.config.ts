import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// No incremental cache configured: every page is per-user and dynamic.
// Add the R2 cache later if static/ISR pages are introduced.
// See https://opennext.js.org/cloudflare/caching
export default defineCloudflareConfig({});
