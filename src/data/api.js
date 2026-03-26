import { mockShopifyProducts, mockShopifyMetaobjects } from './mockData';

/**
 * Data abstraction layer.
 * This file acts as the translator between the raw external Shopify Schema 
 * and the clean internal React state schema.
 */

// Helper to extract a single metafield value
const getMetafield = (product, key) => {
  return product.metafields.find(m => m.key === key)?.value;
};

// Helper to extract a single metaobject field value
const getField = (metaobject, key) => {
  return metaobject.fields.find(f => f.key === key)?.value;
};

export const fetchProducts = async (sizeGroup) => {
  // Simulating network delay for Shopify Storefront API GraphQL query
  return new Promise((resolve) => {
    setTimeout(() => {
      const mapped = { 
        size: [{ id: sizeGroup, title: `${sizeGroup} Inch`, component_type: "size", price: 0 }], 
        body: [], 
        face: [], 
        crown: [] 
      };
      
      mockShopifyProducts.forEach(prod => {
        const cType = getMetafield(prod, 'component_type');
        const sGroup = getMetafield(prod, 'size_group');
        
        if (sGroup === sizeGroup && mapped[cType]) {
          mapped[cType].push({
            id: prod.id,
            product_id: prod.id,
            // We assume the first variant is the active one constraint for the MVP
            variant_id: prod.variants[0].id,
            title: prod.title,
            component_type: cType,
            price: parseInt(prod.variants[0].price, 10),
            preview_asset_url: getMetafield(prod, 'preview_asset_url'),
            anchor_x: getMetafield(prod, 'anchor_x'),
            anchor_y: getMetafield(prod, 'anchor_y'),
            scale_ratio: parseFloat(getMetafield(prod, 'scale_ratio'))
          });
        }
      });
      resolve(mapped);
    }, 300);
  });
};

export const fetchCompatibilityRules = async (sizeGroup) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const rules = mockShopifyMetaobjects.map(mo => ({
        rule_id: mo.id,
        source_type: getField(mo, 'source_type'),
        source_id: getField(mo, 'source_id'),
        target_type: getField(mo, 'target_type'),
        allowed_ids: JSON.parse(getField(mo, 'allowed_ids') || '[]'),
        disallowed_ids: JSON.parse(getField(mo, 'disallowed_ids') || '[]')
      }));
      resolve(rules);
    }, 300);
  });
};
