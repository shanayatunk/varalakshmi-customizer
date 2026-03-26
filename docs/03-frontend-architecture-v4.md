# Frontend Architecture v4

## State Model
state = {
  size,
  selections: {
    body,
    face,
    crown,
    jewellery,
    hands,
    accessories
  }
}

## Cascade Rules (Canonical)

### Size change:
- Clears ALL selections
- Requires user confirmation

### Body change:
- Clears: face, crown, jewellery, hands, accessories

### Face change:
- Clears crown ONLY if incompatible
