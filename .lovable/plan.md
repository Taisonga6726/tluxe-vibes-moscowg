

## Fix: Stale Vite dependency cache causing blank screen

### Problem
The dev server returns **504** for `node_modules/.vite/deps/react-dom_client.js?v=9bc532c4`. The Vite pre-bundled dependency cache is corrupted or stale, preventing React from loading at all. No code bug — pure cache issue.

### Solution

1. **Force Vite cache invalidation** by adding `optimizeDeps.force: true` temporarily in `vite.config.ts`:

```ts
optimizeDeps: {
  force: true,
},
```

2. **Delete the stale cache** by running:
```bash
rm -rf node_modules/.vite
```

3. After confirming the site loads, remove the `force: true` flag (it's only needed once).

### Why this works
Vite pre-bundles dependencies into `node_modules/.vite/deps/`. When the cache hash doesn't match the actual installed packages (e.g., after dependency changes or interrupted builds), the server returns 504. Forcing re-optimization rebuilds the cache from scratch.

### After the fix
I will test the full flow: Home → Catalog → add services to cart → submit an order.

