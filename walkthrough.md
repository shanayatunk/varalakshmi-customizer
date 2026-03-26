# Phase 1 MVP (21-Inch Pilot) Walkthrough

The initial pilot phase of the Varalakshmi Idol Customizer has been successfully proven and visually benchmarked using real transparent `.png` test assets.

## Visual Layering & Cascade Proof

Using dynamically drawn transparent vectors, the CSS coordinate constraints `anchor_x`, `anchor_y`, and `scale_ratio` are definitively respected to keep everything naturally aligned, even when pieces differ in dimensions.

````carousel
![1. Step 1: Body Only Stacked](file:///c:/Users/hp/.gemini/antigravity/brain/f944b1f5-74ed-4b32-8c2c-66fb8e01e79c/1_body_only.png)
<!-- slide -->
![2. Step 2: Face correctly aligned relative to Body via dynamic anchoring](file:///c:/Users/hp/.gemini/antigravity/brain/f944b1f5-74ed-4b32-8c2c-66fb8e01e79c/2_body_face.png)
<!-- slide -->
![3. Step 3: Full component stack - Body, Face, and compatible Crown stacked together correctly!](file:///c:/Users/hp/.gemini/antigravity/brain/f944b1f5-74ed-4b32-8c2c-66fb8e01e79c/3_body_face_crown.png)
<!-- slide -->
![4. Step 4: Incompatible Face selected -> Cascade rule triggers and clears the incompatible Stone Crown! Total price updates smoothly.](file:///c:/Users/hp/.gemini/antigravity/brain/f944b1f5-74ed-4b32-8c2c-66fb8e01e79c/4_incompatible_selection.png)
````

## Verified Cart Payload (v3 Format)
Below is the exact raw payload output intercepted right off the browser dev server log **after Step 4** occurred. 

Notice how making the final `Gold-Plated Face` selection correctly **cleared** the incompatible crown from the final bundle schema output just as we saw visually:

```json
{
  "v": 1,
  "size": "21",
  "items": [
    {
      "variant_id": "var_body_1",
      "product_id": "prod_body_1",
      "component_type": "body",
      "title": "Traditional Saree Body"
    },
    {
      "variant_id": "var_face_z",
      "product_id": "prod_face_z",
      "component_type": "face",
      "title": "Gold-Plated Face"
    }
  ]
}
```

## Approval Check
- [x] Tested responsive Layout & Cascade Behavior
- [x] In-memory metaobject compatibility mappings functional
- [x] Clear variant IDs in the exported schema payload
- [x] Demonstrated transparent layering rendering using strict canonical coordinate anchors
