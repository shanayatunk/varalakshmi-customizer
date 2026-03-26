# Cart Bundle v3

## Bundle JSON (Cart Metafield)

{
  "v": 1,
  "size": "21",
  "items": [
    {
      "variant_id": "123456",
      "product_id": "98765",
      "component_type": "body",
      "title": "VVD049 Body"
    },
    {
      "variant_id": "222333",
      "product_id": "88877",
      "component_type": "face",
      "title": "Brass Face"
    }
  ]
}

## Notes

- Always store variant_id (not just product_id)
- component_type required for reconstruction
- versioning (v) allows schema evolution
