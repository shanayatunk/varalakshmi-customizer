# Compatibility Query Strategy v3

## Approach

Pre-fetch all compatibility rules for selected size on page load.

## Flow

1. User selects size
2. Fetch:
   - products (filtered by size)
   - compatibility rules (metaobjects for size)

3. Store rules in memory (client-side cache)

4. On each selection:
   - apply rules locally (no network call)

## Why

- avoids latency per click
- smoother UX
- scales better

## Fallback

If rules exceed limits:
- chunk fetch by source_type
