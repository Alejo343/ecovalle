# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # dev server at http://localhost:4321
npm run build    # SSG build to dist/
npm run preview  # preview the dist/ build locally
```

No linter or test suite is configured.

## Architecture

Single-page marketing site for Ecovalle, an environmental NGO from Tuluá, Valle del Cauca. Built with **Astro 6 + React 19 + TypeScript**, output is fully static (`output: 'static'`).

### Rendering split

The rule is: **Astro for static content, React (`.tsx`) for interactive components.**

| File | Hydration | Why React |
|------|-----------|-----------|
| `ImpactCounter.tsx` | `client:visible` | Animated counters via `IntersectionObserver` |
| `VolunteerForm.tsx` | `client:load` (via `Contacto.astro`) | Controlled form with step state (form → success) |

All other sections are `.astro` files with no client-side JS.

### Styling

Global CSS variables and utility classes (`.btn`, `.tag`, `.container`, `.section-title`, `.section-sub`) are defined in `src/layouts/Layout.astro` inside `<style is:global>`. Every component inherits them.

- **Astro components**: use `<style>` blocks — Astro scopes them automatically to the component.
- **React components**: use `<style>{`...`}</style>` JSX tags inline — no scoping, class names must be unique.

Color palette lives in `:root` in `Layout.astro`:
```
--verde, --verde-claro, --verde-suave  (primary greens)
--tierra, --tierra-claro               (earthy browns)
--acento                               (#f9a825 yellow, used for highlights)
--texto, --gris, --blanco, --fondo
```

### Content

All content (stats, city lists, jornadas, aliados) is hardcoded directly inside the components — there is no CMS or data layer. To update content, edit the relevant component file:

- Impact numbers → `src/components/ImpactCounter.tsx` (`stats` array)
- Jornadas timeline → `src/components/Jornadas.astro` (`jornadas` array)
- Expansion cities → `src/components/Expansion.astro` (`ciudades` array)
- Allies → `src/components/Aliados.astro` (`grupos` / `empresas` arrays)

### Form submission

`VolunteerForm.tsx` currently simulates submission with a `setTimeout`. There is no backend. To wire up a real endpoint, replace the `setTimeout` in `handleSubmit` with a `fetch` call.

### Page assembly

`src/pages/index.astro` is the only page. It imports and sequences all section components in order. The `<Navbar />` is fixed-positioned; sections use `id` anchors (`#nosotros`, `#impacto`, `#jornadas`, `#aliados`, `#contacto`) for in-page navigation.
