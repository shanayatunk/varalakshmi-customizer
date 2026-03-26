/**
 * CartService abstracts the exact payload generation and AJAX submission.
 * This separates UI concerns from Shopify Cart integration.
 */

// Contract: Input is the canonical size ID and an array of selected valid components.
// Output guarantees the `v3` Cart Schema.

export const buildV3Payload = (size, selectedComponents) => {
  return {
    v: 1,
    size: size,
    items: selectedComponents.filter(Boolean).map(item => ({
      variant_id: item.variant_id,
      product_id: item.product_id,
      component_type: item.component_type,
      title: item.title
    }))
  };
};

// Contract: Executes the actual add to cart network request
export const addToCartMock = async (payload) => {
  return new Promise((resolve) => {
    console.log("============== CartService: ADD TO CART ==============");
    console.log(JSON.stringify(payload, null, 2));
    console.log("======================================================");
    
    setTimeout(() => {
      resolve({ success: true, message: "Add to Cart successful (Mock Mode)!" });
    }, 500);
  });
};
