---
"cloudflare-api-js": patch
---

Fields with generic unknown type are now typed more specifically (e.g., WorkersKvBulkGetResultWithMetadata now uses WorkersKvAny for value/metadata).
