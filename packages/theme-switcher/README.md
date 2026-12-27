<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/poyrazavsever/drape-switcher/drape-branding/packages/theme-switcher/brand/logo-dark.svg">
    <img src="https://raw.githubusercontent.com/poyrazavsever/drape-switcher/drape-branding/packages/theme-switcher/brand/logo.svg" width="475" alt="Drape Switcher">
  </picture>
</p>

# Drape Switcher

React theme switching with CSS variables, system preferences and persistent light, dark and custom themes.

[Documentation](https://switcher.drapeui.com) · [Source](https://github.com/poyrazavsever/drape-switcher/tree/drape-branding) · [Report an issue](https://github.com/poyrazavsever/drape-switcher/issues)

> The Drape package name is pending publication. The install command below targets the upcoming release. To try it today, build this branch locally.

## Installation

Install alongside React and React DOM 18 or later.

```sh
npm install drape-switcher
```

## Quick start

Define themes once, then place the picker inside the provider. Selecting **System** follows the operating system preference.

```tsx
"use client";

import { ThemeProvider, ThemeSwitcher, type ThemesConfig } from "drape-switcher";

const themes = {
  light: { name: "light", type: "light", colors: { page: "#f4fcf0", ink: "#0b3025" } },
  dark: { name: "dark", type: "dark", colors: { page: "#0b3025", ink: "#f4fcf0" } },
} satisfies ThemesConfig;

export function Appearance() {
  return (
    <ThemeProvider themes={themes} defaultTheme="system">
      <section style={{ background: "var(--color-page)", color: "var(--color-ink)" }}>
        <h2>Appearance</h2>
        <ThemeSwitcher variant="buttons" />
      </section>
    </ThemeProvider>
  );
}
```

The provider writes CSS variables to `:root` and applies the active class to the document element. Nested colors such as `{ card: { border: "#87ea99" } }` become `--color-card-border`.

## Controls

| Export | Use |
| --- | --- |
| `ThemeSwitcher` | Choose `buttons`, `dropdown` or `toggle`. Set `includeSystem={false}` to hide the system option. |
| `ThemeToggle` | Add a compact theme control. |
| `useTheme()` | Read `theme`, `resolvedTheme`, `themes` and `systemTheme`, or call `setTheme` and `toggleTheme`. |
| `flattenTheme` | Convert a palette to a map of CSS variables. |
| `createCssString` | Generate CSS for a theme and selector. |

For a custom control, render this component inside the same provider.

```tsx
"use client";

import { useTheme } from "drape-switcher";

export function NightMode() {
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  return (
    <button type="button" aria-pressed={dark} onClick={() => setTheme(dark ? "light" : "dark")}>
      Dark mode
    </button>
  );
}
```

## Provider options

| Prop | Default | Purpose |
| --- | --- | --- |
| `themes` | Required | Map each name to a theme with a matching `name` and a `colors` palette. |
| `defaultTheme` | `light` | Initial theme when no preference has been saved. |
| `enableSystem` | `true` | Track system appearance. |
| `enableStorage` | `true` | Save the choice in local storage. |
| `attribute` | `class` | Use `data-theme` for attribute selectors. |
| `selector` | `:root` | Scope the generated variables. |
| `storageKey` | `reactive-switcher-theme` | Use a separate key for independent preferences. |
| `styleId` | `reactive-switcher-styles` | Give each provider a unique style element. |

## Moving from Reactive Switcher

Change the import path to `drape-switcher`. Existing saved preferences still work because the default storage key is unchanged. For Drape UI, import `drapeThemes` from `drape-ui/themes` and load `drape-ui/preset.css` once.

## Build locally

```sh
git clone --branch drape-branding https://github.com/poyrazavsever/drape-switcher.git
cd drape-switcher
cd packages/theme-switcher
pnpm install --frozen-lockfile
pnpm build
pnpm typecheck
npm pack --ignore-scripts
```

Install the generated `.tgz` in a test project with `npm install /path/to/package.tgz`.

## Drape packages

[Drape UI](https://github.com/poyrazavsever/drape-ui/tree/drape-branding) · [Drape Switcher](https://github.com/poyrazavsever/drape-switcher/tree/drape-branding) · [Drape Image](https://github.com/poyrazavsever/drape-image/tree/drape-branding)

## License

MIT © Poyraz Avsever
