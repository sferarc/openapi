---
"vercel-api-js": patch
---

Clarified and updated the delivery health criteria for drains: a drain is now considered 'failing' if every finished delivery failed, or if more than 5 deliveries failed and they are at least 1% of all finished deliveries.
