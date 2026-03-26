# Storefront API Setup v3

## Required Metafields (Expose to Storefront API)

Namespace: custom

- component_type
- size_group
- builder_enabled
- preview_asset_url
- compatible_size_groups
- style_type
- anchor_x
- anchor_y
- scale_ratio

## Steps

1. Create metafield definitions
2. Enable Storefront access
3. Create metaobjects
4. Test query

## Warning

If any metafield is missing:
- filtering breaks silently
