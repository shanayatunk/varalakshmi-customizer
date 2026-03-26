/**
 * mockData.js
 * Strictly mimics the Shopify Storefront API GraphQL response for Products and Metaobjects.
 */

export const mockShopifyProducts = [
  // BODIES
  {
    id: "gid://shopify/Product/body1",
    title: "Traditional Saree Body",
    variants: [{ id: "gid://shopify/ProductVariant/vbody1", price: "2500" }],
    metafields: [
      { key: "component_type", value: "body" },
      { key: "size_group", value: "21" },
      { key: "preview_asset_url", value: "/assets/pilot/body_01.png" },
      { key: "anchor_x", value: "50%" },
      { key: "anchor_y", value: "50%" },
      { key: "scale_ratio", value: "1.0" }
    ]
  },
  {
    id: "gid://shopify/Product/body2",
    title: "Premium Silk Body",
    variants: [{ id: "gid://shopify/ProductVariant/vbody2", price: "3500" }],
    metafields: [
      { key: "component_type", value: "body" },
      { key: "size_group", value: "21" },
      { key: "preview_asset_url", value: "/assets/pilot/body_02.png" },
      { key: "anchor_x", value: "50%" },
      { key: "anchor_y", value: "50%" },
      { key: "scale_ratio", value: "1.0" }
    ]
  },
  {
    id: "gid://shopify/Product/body3",
    title: "Classic Cotton Body",
    variants: [{ id: "gid://shopify/ProductVariant/vbody3", price: "1800" }],
    metafields: [
      { key: "component_type", value: "body" },
      { key: "size_group", value: "21" },
      { key: "preview_asset_url", value: "/assets/pilot/body_03.png" },
      { key: "anchor_x", value: "50%" },
      { key: "anchor_y", value: "50%" },
      { key: "scale_ratio", value: "1.0" }
    ]
  },

  // FACES
  {
    id: "gid://shopify/Product/face1",
    title: "Brass Face",
    variants: [{ id: "gid://shopify/ProductVariant/vface1", price: "800" }],
    metafields: [
      { key: "component_type", value: "face" },
      { key: "size_group", value: "21" },
      { key: "preview_asset_url", value: "/assets/pilot/face_01.png" },
      { key: "anchor_x", value: "50%" },
      { key: "anchor_y", value: "28%" },
      { key: "scale_ratio", value: "0.85" }
    ]
  },
  {
    id: "gid://shopify/Product/face2",
    title: "Silver-Coated Face",
    variants: [{ id: "gid://shopify/ProductVariant/vface2", price: "1500" }],
    metafields: [
      { key: "component_type", value: "face" },
      { key: "size_group", value: "21" },
      { key: "preview_asset_url", value: "/assets/pilot/face_02.png" },
      { key: "anchor_x", value: "50%" },
      { key: "anchor_y", value: "28%" },
      { key: "scale_ratio", value: "0.85" }
    ]
  },
  {
    id: "gid://shopify/Product/face3",
    title: "Gold-Plated Face",
    variants: [{ id: "gid://shopify/ProductVariant/vface3", price: "2200" }],
    metafields: [
      { key: "component_type", value: "face" },
      { key: "size_group", value: "21" },
      { key: "preview_asset_url", value: "/assets/pilot/face_03.png" },
      { key: "anchor_x", value: "50%" },
      { key: "anchor_y", value: "28%" },
      { key: "scale_ratio", value: "0.85" }
    ]
  },

  // CROWNS
  {
    id: "gid://shopify/Product/crown1",
    title: "Simple Crown",
    variants: [{ id: "gid://shopify/ProductVariant/vcrown1", price: "400" }],
    metafields: [
      { key: "component_type", value: "crown" },
      { key: "size_group", value: "21" },
      { key: "preview_asset_url", value: "/assets/pilot/crown_01.png" },
      { key: "anchor_x", value: "50%" },
      { key: "anchor_y", value: "20%" },
      { key: "scale_ratio", value: "0.90" }
    ]
  },
  {
    id: "gid://shopify/Product/crown2",
    title: "Stone Crown",
    variants: [{ id: "gid://shopify/ProductVariant/vcrown2", price: "900" }],
    metafields: [
      { key: "component_type", value: "crown" },
      { key: "size_group", value: "21" },
      { key: "preview_asset_url", value: "/assets/pilot/crown_02.png" },
      { key: "anchor_x", value: "50%" },
      { key: "anchor_y", value: "20%" },
      { key: "scale_ratio", value: "0.90" }
    ]
  },
  {
    id: "gid://shopify/Product/crown3",
    title: "Grand Kundan Crown",
    variants: [{ id: "gid://shopify/ProductVariant/vcrown3", price: "1800" }],
    metafields: [
      { key: "component_type", value: "crown" },
      { key: "size_group", value: "21" },
      { key: "preview_asset_url", value: "/assets/pilot/crown_03.png" },
      { key: "anchor_x", value: "50%" },
      { key: "anchor_y", value: "20%" },
      { key: "scale_ratio", value: "0.90" }
    ]
  }
];

export const mockShopifyMetaobjects = [
  {
    id: "gid://shopify/Metaobject/rule_1",
    type: "builder_compatibility_rule",
    fields: [
      { key: "source_type", value: "face" },
      { key: "source_id", value: "gid://shopify/Product/face3" }, // Gold-Plated Face
      { key: "target_type", value: "crown" },
      { key: "disallowed_ids", value: '["gid://shopify/Product/crown2"]' }, // Stone Crown
      { key: "allowed_ids", value: '[]' }
    ]
  }
];
