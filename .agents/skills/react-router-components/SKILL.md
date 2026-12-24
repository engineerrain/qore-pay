---
name: react-router-components
description: Rules for building UI in this React Router app - design tokens, Tailwind classes, folder structure and accessibility. Use whenever creating, editing, refactoring or reviewing any component, page, route UI or styling, even if the request does not mention design or accessibility.
---

# React Router components

## Before writing code
1. Read the theme file (usually `app/app.css`, the `@theme` block; for Tailwind v3, `tailwind.config.*`). It is the source of truth.
2. Search `app/components/` for something to reuse or extend. Don't build a second Button.
3. Match the patterns of neighbouring components.

## Design theme and tokens
- Use theme tokens for color, type, spacing, radius, shadow and motion: `bg-primary`, not `bg-[#2563eb]` or a raw palette color like `bg-blue-600` when a semantic token exists.
- No hex, rgb or inline `style` values for anything a token covers.
- Support every theme the app defines (such as dark mode).
- If no token fits, stop and ask. Don't invent one silently.

## No unnecessary arbitrary values
Use the scale whenever it can express the value. In Tailwind v4 one spacing step is `0.25rem` by default (4px at a 16px root), so divide pixels by 4.

| Avoid | Use |
|---|---|
| `w-[500px]` | `w-125` |
| `p-[16px]` | `p-4` |
| `gap-[0.5rem]` | `gap-2` |
| `rounded-[8px]` | `rounded-lg` (if the theme maps it to 8px) |

Check the theme first, since it can override these scales. In Tailwind v3, only the configured steps exist. An arbitrary value is acceptable only when no token or utility can express it (for example a complex `grid-template-columns`); add a comment saying why.

Prefer fluid sizing (`w-full max-w-125`) over fixed widths so layouts fit small screens.

## Structure
One folder per component, kebab-case:

```
app/components/user-card/
  user-card.tsx        # implementation
  index.ts             # public export
  user-card.test.tsx   # if the project has tests
```

```ts
// index.ts
export { UserCard } from "./user-card";
export type { UserCardProps } from "./user-card";
```

- Import from the folder (`~/components/user-card`), not the inner file.
- Use named exports and typed props. Keep one main component per file; move subcomponents into their own files.
- Keep route modules thin. Data loading stays in `loader`/`action`; components receive props.
- Order each file: imports, types, constants, component, helpers.
- Use the project's existing class-merging and variant helpers (such as `cn` or `cva`).
- Write complete class names. Don't build them like `` `bg-${color}` ``, because Tailwind can't detect them.
- Use Tailwind v4 canonical variant shorthands (`has-checked:`, `has-focus-visible:`, `has-disabled:`, `group-has-checked:`, `not-group-has-checked:`) instead of arbitrary `has-[:...]` brackets (`suggestCanonicalClasses`).
- Never apply two utilities that set the same CSS property on the same element (such as `hidden` with `group-has-checked:inline-flex`), to avoid `cssConflict` warnings.

## Accessibility and inclusivity (target WCAG 2.2 AA)
- Use semantic HTML first: `button` for actions, `Link` for navigation. Add ARIA only when HTML can't do the job.
- Everything works by keyboard, with a visible focus style and logical order.
- Give every control an accessible name. Label inputs; a placeholder is not a label.
- Link errors to fields with `aria-describedby`, set `aria-invalid`, and announce async status changes.
- Text contrast at least 4.5:1 (3:1 for large text and UI boundaries). Never rely on color alone.
- Meaningful images get descriptive `alt`; decorative ones get `alt=""`.
- Touch targets at least 24x24px, ideally 44x44px.
- Respect reduced motion (`motion-reduce:`).
- Dialogs, menus and tabs need correct focus handling; use the project's accessible primitives.
- Use plain, gender-neutral language. Don't assume name format, ability, locale or device. Allow for long text, zoom to 200% and right-to-left layouts (`ms-`/`me-` over `ml-`/`mr-`).

## Before finishing
- [ ] Tokens used; no unexplained arbitrary values
- [ ] Folder and `index.ts` in place
- [ ] Keyboard, labels, contrast and small screens checked
- [ ] Typecheck and lint pass

Report anything you could not verify instead of claiming it passed.
