---
name: Separate API artifact routing
description: How frontend requests reach the separately managed API service.
---

The web artifact must proxy `/api/*` to the API service during local development, while the shared artifact router owns `/api` in the deployed topology. Client helpers must validate the expected JSON success shape instead of treating any 2xx response as delivery.

**Why:** A static SPA fallback can return `index.html` with HTTP 200 when an API path is misrouted, creating a false success state for visitors.

**How to apply:** Keep API requests on the `/api` prefix, keep the API artifact registered on that path, and require `{ ok: true }` before showing a submitted state.