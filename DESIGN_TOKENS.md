# Design Tokens Reference

## Overview

The app now uses a centralized design token system defined in `src/lib/tokens.css`. This provides complete color and styling control through CSS variables, making it easy to update the design globally.

## Color Tokens

### Light/Dark Theme Variables

All colors are automatically switched between light and dark themes.

#### Core Colors

- `--background`: Page background (black in dark, light gray in light)
- `--foreground`: Primary text color (white in dark, near-black in light)
- `--card`: Card/surface background (#111 in dark, #fff in light)
- `--card-foreground`: Card text color
- `--popover`: Popover/modal background
- `--primary`: Primary button color (white in dark, black in light)
- `--primary-foreground`: Text on primary buttons
- `--secondary`: Secondary surfaces
- `--muted`: Disabled/inactive background (#202020 in dark, #f0f0f0 in light)
- `--muted-foreground`: Disabled/secondary text (#a1a1a1 in dark, #444 in light)
- `--accent`: Hover states, subtle highlights (#2a2a2a in dark, #e5e5e5 in light)

#### Status Colors

- `--success`: Green (#22c55e dark, #16a34a light)
- `--warning`: Amber (#f59e0b dark, #d97706 light)
- `--danger`: Red (#ef4444 dark, #dc2626 light)
- `--destructive`: Red for destructive actions

#### Terminal Colors (USSD Simulator)

- `--terminal-bg`: Terminal background (black)
- `--terminal-fg`: Terminal text (#00ff00 dark, #e0e0e0 light)
- `--terminal-border`: Terminal border with transparency

#### UI Colors

- `--border`: Border color (rgba(255,255,255,0.1) dark, rgba(0,0,0,0.1) light)
- `--input`: Input background (rgba(255,255,255,0.08) dark, rgba(0,0,0,0.08) light)
- `--ring`: Focus ring color (#888 dark, #555 light)

### Shadow Tokens

- `--shadow-sm`: Subtle shadow
- `--shadow-md`: Medium shadow
- `--shadow-lg`: Large shadow
- `--shadow-xl`: Extra large shadow

Automatically adjusted for light/dark theme.

### Radius Tokens

- `--radius-sm`: 2px (radius - 4px)
- `--radius-md`: 6px (radius - 2px)
- `--radius-lg`: 12px (base radius)
- `--radius-xl`: 16px (radius + 4px)

### Font Tokens

- `--font-sans`: Sans-serif stack (Inter, system-ui, etc.)
- `--font-mono`: Monospace stack (SF Mono, Menlo, etc.)

## Using Tokens in Components

### With Tailwind Classes

```jsx
<div className="bg-card text-card-foreground rounded-lg border border-border shadow-md">
  {/* Uses token-based colors */}
</div>
```

### With Inline Styles

```jsx
<div
  style={{ backgroundColor: "var(--card)", color: "var(--card-foreground)" }}
>
  {/* Direct CSS variable access */}
</div>
```

### With CSS

```css
.my-component {
  background-color: var(--card);
  color: var(--card-foreground);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-lg);
  border-radius: var(--radius-lg);
}
```

## Component Classes

Pre-built component classes using tokens:

### Buttons

```jsx
<button className="btn-primary">Primary Button</button>
<button className="btn-secondary">Secondary Button</button>
<button className="btn-ghost">Ghost Button</button>
<button className="btn-destructive">Delete Button</button>
```

### Cards

```jsx
<div className="card">
  <div className="card-header">
    <h2 className="card-title">Title</h2>
  </div>
  <div className="card-content">Content here</div>
</div>
```

### Badges

```jsx
<span className="badge badge-success">Success</span>
<span className="badge badge-warning">Warning</span>
<span className="badge badge-danger">Error</span>
<span className="badge badge-muted">Neutral</span>
```

### Inputs

```jsx
<input className="input" placeholder="Enter text..." />
```

## Animations

- `animate-in slide-in-from-right`: Slide toast notifications in from right
- `animate-fade-in`: Fade in animation
- `animate-pulse-dim`: Subtle pulse effect

## Monochromatic Palette

The design uses a strict black/gray/white palette inspired by Next.js:

- No bright accent colors (greens, blues, purples)
- Status colors (success/warning/danger) are muted and restrained
- Hierarchy through grayscale variations
- Consistent across both light and dark themes

## Updating the Design

To change colors globally, edit `src/lib/tokens.css`:

1. **Change dark theme**: Modify `:root` CSS variables
2. **Change light theme**: Modify `.light` class CSS variables
3. **Add new tokens**: Define in both `:root` and `.light`, then use in components

Example: To make the background darker:

```css
:root {
  --background: #0a0a0a; /* was #000000 */
}
```

Changes apply immediately to all components using the token.
