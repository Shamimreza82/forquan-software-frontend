# Type Safety Guidelines

## framer-motion components

Always cast `motion.div` to bypass framer-motion v11+'s strict types that strip standard HTML attributes (`className`, `onClick`, etc.):

```tsx
const MotionDiv = motion.div as React.FC<any>
const MotionBox = motion.div as React.FC<any>
```

Use the alias instead of `motion.div` directly. Applies to `motion.span`, `motion.section`, etc. as needed.

## Interface definitions

Never extend `React.HTMLAttributes<HTMLDivElement>` if the interface redefines `title` (conflicts with `HTMLAttributes`'s own `title?: string`):

```tsx
// BAD — title type conflict
export interface BadProps extends React.HTMLAttributes<HTMLDivElement> {
  title: React.ReactNode
}

// GOOD — flat interface with explicit HTML props
export interface GoodProps {
  title: React.ReactNode
  description?: React.ReactNode
  className?: string
  id?: string
}
```

If you need full div HTML props but must redefine `title`, use `Omit`:

```tsx
export interface SafeProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title: React.ReactNode
}
```

## Remove unused imports

Check for unused imports flagged during build. Delete them — don't leave dead code.

## Verify

Always run `npx next build` to typecheck before committing.
