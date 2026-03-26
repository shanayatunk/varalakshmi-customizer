# Preset → Variant Resolution

## Problem
Presets store product_ids but cart requires variant_ids

## Solution

On preset load:

1. Fetch product
2. Resolve default variant
3. Store variant_id in state

## Example

preset.product_ids → fetch → product.variants[0].id

## Note
If multiple variants exist:
- use default variant
- or add metafield for preferred variant
