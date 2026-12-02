# Rental Manager — Figma V2 redesign implementation

This update aligns the existing React/Vite application with the connected Figma file `Untitled`.

## Figma source of truth

Inspected Figma pages and frames:
- `00 — Design System` / `01 · Semantic palette` (`16:12`)
- `03 — Admin Dashboard` / mobile admin dashboard (`16:433`)
- `04 — House Management` / mobile houses (`16:605`)
- `19 — V2 Mobile & Desktop` / V2 mobile owner dashboard light (`41:13117`)
- `20 — V2 Payments & Bills`

Semantic tokens applied from the Figma Design System:
- Brand forest: `#166534`
- Primary action: `#16A34A`
- Background: `#F7F8FA`
- Surface: `#FFFFFF`
- Primary text: `#17211B`
- Secondary text: `#667085`
- Border: `#E4E7EC`
- Success surface: `#EEF7F0`

## Implementation scope

- Updated shared theme tokens and typography to match the Figma semantic palette and Inter typography.
- Changed the owner workspace toolbar to the light surface treatment and aligned sidebar active states.
- Restyled the owner overview hero as a light, bordered property overview while retaining its live metrics and navigation.
- Restyled house cards with forest-green door headers, white content surfaces, and readable paid/waiting/unpaid status chips.
- Applied the same shared surface and action palette to tenant screens without changing tenant permissions or workflows.
- Preserved existing routes, Firebase service calls, rent/bill logic, and approval actions.

## Validation status

- Source edits are limited to shared styling and presentation classes in `src/index.css`, `OwnerDashboard.jsx`, `OwnerHome.jsx`, `HouseManager.jsx`, and `TenantDashboard.jsx`.
- `npm ci` was attempted but did not complete within the available execution window. Therefore `npm run build` and `npm test` have not been verified in this environment.
- Run `npm ci`, `npm run build`, and `npm test` locally before deployment. Test owner and tenant flows with a non-production Firebase project first.
