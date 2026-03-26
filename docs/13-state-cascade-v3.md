# State Cascade v3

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

## Cascade Rules

### When SIZE changes:
- Clear ALL selections (body, face, crown, jewellery, hands, accessories)
- Prompt user: "Changing size will reset your current design. Continue?"

### When BODY changes:
- Clear: face, crown, jewellery, hands, accessories

### When FACE changes:
- Clear: crown (if incompatible)

---

## UX Behavior

- Always show confirmation on destructive reset (size change)
- Body change → silent reset (acceptable)
- Size change → explicit confirmation (required)
