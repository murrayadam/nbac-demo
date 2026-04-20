---
name: fusion-to-publish
description: >
  Register components built in Builder.io Fusion for use in Publish's visual
  editor, across React (Next.js, Remix, Gatsby, Hydrogen), Qwik, Vue/Nuxt,
  Svelte, Solid, React Native, and Angular. Detects the framework from
  package.json, installs the matching Builder SDK, and scaffolds the routes,
  registry, SDK configuration, and .builderrules for that framework. Maps
  TypeScript props to Builder input types and generates registerComponent()
  calls. Use when the user wants to register a component for Publish, set up
  Publish integration, make components available in the visual editor, do a
  Fusion-to-Publish or f2p setup, connect Fusion output to the headless CMS,
  bulk-register components from a directory, or make components draggable for
  non-developers — even if they don't mention "Publish" by name.
---

# Fusion to Publish

Bridge Builder.io Fusion (code generation) and Publish (visual CMS) by registering components for the visual editor — across any supported framework.

## What You'll Do

1. **Detect the framework and pick the SDK** — read `package.json`, look up the matching Builder SDK
2. **Set up Publish integration** — scaffold the route(s), registry, SDK config, and `.builderrules` for that framework
3. **Register a component** — read prop types, map to Builder input types, add to registry
4. **Bulk-register components** — scan a directory and register all components at once

## Framework Detection and SDK Selection

**Always run this first.** Every other workflow depends on knowing which framework and SDK you're targeting.

### Detection

Read `package.json` (and any workspace roots like `apps/*/package.json`) and check `dependencies` + `devDependencies` in this order. The first match wins.

| Detected dependency | Framework | SDK package | SDK generation |
|---|---|---|---|
| `next` | Next.js (App Router or Pages Router) | `@builder.io/react` | Gen 1 |
| `@remix-run/react` or `@remix-run/node` | Remix | `@builder.io/sdk-react` | Gen 2 |
| `@shopify/hydrogen` | Hydrogen | `@builder.io/sdk-react` | Gen 2 |
| `gatsby` | Gatsby | `@builder.io/react` | Gen 1 |
| `react` (no framework above) | Plain React / Vite / CRA | `@builder.io/sdk-react` | Gen 2 |
| `nuxt` | Nuxt | `@builder.io/sdk-vue` | Gen 2 |
| `vue` (no Nuxt) | Vue | `@builder.io/sdk-vue` | Gen 2 |
| `@builder.io/qwik` or `@builder.io/qwik-city` | Qwik / Qwik City | `@builder.io/sdk-qwik` | Gen 2 |
| `svelte` or `@sveltejs/kit` | Svelte / SvelteKit | `@builder.io/sdk-svelte` | Gen 2 |
| `solid-js` | Solid | `@builder.io/sdk-solid` | Gen 2 |
| `react-native` or `expo` | React Native / Expo | `@builder.io/sdk-react-native` | Gen 2 |
| `@angular/core` | Angular (17+ required for Gen 2) | `@builder.io/sdk-angular` | Gen 2 |

Also detect:
- **TypeScript vs. JavaScript** — presence of `tsconfig.json` or `typescript` in devDependencies
- **Source directory** — `src/` vs. project root
- **Env var pattern** — Next.js / Gatsby / CRA use `.env.local` with `NEXT_PUBLIC_` / `GATSBY_` / `REACT_APP_` prefixes; Vite uses `.env.local` with `VITE_` prefix; Nuxt uses `.env` with `NUXT_PUBLIC_` prefix; SvelteKit uses `.env` with `PUBLIC_` prefix; Angular uses `src/environments/environment.ts`; Remix/Hydrogen/Qwik use `.env` with framework-specific conventions.
- **Version of the framework** (for routing/API differences, e.g., Next.js 14 vs 15)

### When detection is ambiguous

If multiple frameworks are present (e.g., a monorepo with both a Next.js and a Nuxt app), **do not guess** — list what you found and ask the user which app to target. If no supported framework is detected, report what you found and stop; do not attempt a generic React install.

### Anti-pattern: Do NOT assume React/Next.js

The prior version of this skill hardcoded Next.js. Do not carry that assumption forward. Every path, config file, route convention, env prefix, and SDK import in the rest of this skill depends on the detected framework.

## Workflow 1: Set Up Publish Integration

Run once per project. Each step is idempotent — skip what already exists. All paths and commands in this workflow branch on the detected framework.

### Prerequisites

- A project using one of the frameworks in the detection table
- A Builder.io Publish space with a public API key

### Steps

1. **Detect framework, SDK, and project layout** (per the section above). If detection is ambiguous or unsupported, stop and ask.

2. **Install the matching SDK.** Use the package manager indicated by the lockfile (`pnpm-lock.yaml` → pnpm, `yarn.lock` → yarn, `bun.lockb` → bun, otherwise npm). Install the SDK from the detection table, plus `@builder.io/dev-tools` for supported frameworks (Next.js, Remix, Gatsby, Hydrogen, Vite-React; skip for Angular, React Native, and Nuxt where dev-tools integration is not applicable).

   Example (npm + Next.js): `npm install @builder.io/react @builder.io/dev-tools`
   Example (pnpm + Nuxt): `pnpm add @builder.io/sdk-vue`
   Example (npm + SvelteKit): `npm install @builder.io/sdk-svelte`
   Example (pnpm + Qwik): `pnpm add @builder.io/sdk-qwik`
   Example (npm + Angular): `npm install @builder.io/sdk-angular`

3. **Configure the API key.** Write the key to the framework's local env file with the correct prefix, and add it to `.gitignore` if not already ignored. Also create a `.env.example` with a placeholder.

   | Framework | File | Variable name |
   |---|---|---|
   | Next.js | `.env.local` | `NEXT_PUBLIC_BUILDER_API_KEY` |
   | Gatsby | `.env.development` / `.env.production` | `GATSBY_BUILDER_API_KEY` |
   | CRA | `.env.local` | `REACT_APP_BUILDER_API_KEY` |
   | Vite / Remix / Hydrogen / Qwik | `.env` (or `.env.local`) | `VITE_BUILDER_API_KEY` (Vite), `PUBLIC_BUILDER_API_KEY` (Remix/Hydrogen), `PUBLIC_BUILDER_API_KEY` (Qwik) |
   | Nuxt | `.env` | `NUXT_PUBLIC_BUILDER_API_KEY` |
   | SvelteKit | `.env` | `PUBLIC_BUILDER_API_KEY` |
   | Angular | `src/environments/environment.ts` | `builderApiKey` field on the environment object |
   | React Native (Expo) | `.env` | `EXPO_PUBLIC_BUILDER_API_KEY` |

   If the key is found in a non-local env file that may be committed (`.env` in a Next.js project, for example), warn the user and suggest moving it. If not found anywhere, ask the user for the public API key.

4. **Create the component registry file.** This is the central place where custom components get registered. Location and contents depend on the SDK:

   - **React Gen 1** (Next.js, Gatsby): `builder-registry.ts` at the project root (or `src/` root). Must include the `"use client"` directive for Next.js App Router. Initializes via `@builder.io/react`'s `Builder.registerComponent()`.
   - **React Gen 2** (Remix, Hydrogen, Vite-React): `builder-registry.ts`. Exports a `customComponents` array consumed by `<Content customComponents={...} />`.
   - **Vue Gen 2** (Nuxt, Vue): `builder-registry.ts`. Exports a `customComponents` array consumed by `<Content :custom-components="..." />`.
   - **Qwik Gen 2**: `builder-registry.ts`. Exports a `CUSTOM_COMPONENTS` array consumed by `<Content customComponents={...} />`.
   - **Svelte Gen 2**: `builder-registry.ts`. Exports a `customComponents` array.
   - **Solid Gen 2**: `builder-registry.ts`. Exports a `customComponents` array.
   - **Angular Gen 2**: `src/builder-registry.ts`. Exports a `CUSTOM_COMPONENTS` array passed to the `[customComponents]` input of `<builder-content>`.
   - **React Native**: `builder-registry.ts`. Exports a `customComponents` array.

   See [references/scaffolding-templates.md](references/scaffolding-templates.md) for the exact per-framework templates.

5. **Create the route/page that renders Builder content.** This differs significantly by framework:

   | Framework | File | Notes |
   |---|---|---|
   | Next.js App Router | `app/[...page]/page.tsx` (or `src/app/...`) | Server component; uses `@builder.io/sdk` for fetching. Use `[...page]` (required), not `[[...page]]`. In Next 15+, `params` is a Promise. |
   | Next.js Pages Router | `pages/[[...page]].tsx` | `getStaticProps` / `getStaticPaths`; use `@builder.io/react`'s `BuilderComponent`. |
   | Remix | `app/routes/$.tsx` (splat route) | `loader` fetches content; render with `<Content>` from `@builder.io/sdk-react`. |
   | Hydrogen | `app/routes/$.tsx` | Same pattern as Remix. |
   | Gatsby | `gatsby-node.js` creates pages from Builder content, plus a template component | Uses `@builder.io/react`'s `BuilderComponent`. |
   | Nuxt | `pages/[...slug].vue` | `useAsyncData` + `fetchOneEntry` from `@builder.io/sdk-vue`. |
   | Vue (Vue Router) | Router catch-all route | Same `fetchOneEntry` pattern. |
   | Qwik City | `src/routes/[...index]/index.tsx` | `routeLoader$` + `fetchOneEntry` from `@builder.io/sdk-qwik`. |
   | SvelteKit | `src/routes/[...catchall]/+page.server.ts` + `+page.svelte` | `load` function + `<Content>` from `@builder.io/sdk-svelte`. |
   | Solid (SolidStart) | `src/routes/[...catchall].tsx` | `createAsync` + `fetchOneEntry` from `@builder.io/sdk-solid`. |
   | Angular | A Builder page component wired into the router with a wildcard route | `<builder-content>` from `@builder.io/sdk-angular`. |
   | React Native | A screen component using `<Content>` from `@builder.io/sdk-react-native` | No file-based routing; wire into the app's navigator. |

   Before creating, check for an existing catch-all / wildcard route. If found, show the user and ask how to proceed rather than overwriting.

   See [references/scaffolding-templates.md](references/scaffolding-templates.md) for per-framework route templates.

6. **Create a wrapper component** (when useful). For React Gen 1 (Next.js), create `components/builder.tsx` — a `"use client"` wrapper around `BuilderComponent` that side-effect-imports the registry (`import "@/builder-registry"`) so all registrations happen before render. For Gen 2 SDKs, the registry is passed explicitly as a prop (`customComponents={...}`), so a dedicated wrapper is optional — but still useful for centralizing the import. Create a framework-idiomatic equivalent when it reduces per-page boilerplate.

7. **Wrap the build config with `@builder.io/dev-tools`** — only for frameworks where dev-tools has integration. Currently: Next.js (`next.config.{js,ts,mjs}`), Vite-based apps (Vite-React, SvelteKit, Qwik, SolidStart — wrap the Vite config), Gatsby (`gatsby-config.js`). Skip for Angular, Nuxt, React Native. Before wrapping, search the config for `@builder.io/dev-tools` or `BuilderDevTools` and skip if already present. Also check for and fix double-wrapping (`BuilderDevTools()(BuilderDevTools()(...))`).

8. **Create or update `.builderrules`** with component-creation conventions adapted to the detected framework (file extension, styling approach, import style, route conventions, SDK package name). See [references/scaffolding-templates.md](references/scaffolding-templates.md) for the default template and per-framework adaptations.

### After Scaffolding

Tell the user:

> Publish integration is set up for your **{framework}** app using **{sdk-package}**. Deploy to a public URL (Vercel, Netlify, Cloudflare, etc.) — Builder's visual editor cannot load `localhost`. Also add `{env-var-name}` to your hosting platform's environment variables. Then use this skill to register components.

## Workflow 2: Register a Component

When the user wants to register a component for Publish's visual editor.

### Prerequisites

Verify scaffolding is complete: the registry file exists, the route exists, the SDK is installed. If anything is missing, offer to run Workflow 1 first. Also re-read the framework detection output — the registration code emitted depends on which SDK is in use.

### Steps

1. **Read the component file.** Find the exported props interface or type (TypeScript) or prop definitions (`defineProps` for Vue, `@Input()` for Angular, prop declarations for Svelte, etc.). If the type is imported from another file, follow the import. Skip framework-internal types (`ReactNode`, `CSSProperties`, `MouseEventHandler`, `HTMLAttributes`, Vue's `PropType<MouseEvent>`, Angular's `EventEmitter`, etc.).

2. **Map props to Builder inputs.** Input type mapping is **SDK-agnostic** — the input schema is the same for every SDK. Use the type mapping in [references/sdk-reference.md](references/sdk-reference.md). Key rules:
   - Evaluate the declared type first, then apply name heuristics only for plain strings
   - String literal unions (`'a' | 'b'`) → `type: "text"` with `enum` array (NOT `type: "enum"`)
   - `list` inputs MUST have `defaultValue: []`
   - `object` inputs MUST have `defaultValue: {}`
   - React `children: ReactNode` / Vue default slot / Svelte `<slot>` / Angular `<ng-content>` → skip the prop, add `canHaveChildren: true` to the registration
   - Generate `friendlyName` from camelCase/PascalCase (`backgroundColor` → `"Background Color"`)
   - Generate `helperText` for non-obvious inputs
   - Use `advanced: true` for typically-defaulted props (`className`, `id`, `class`)

3. **Generate the registration.** The shape of the registration differs by SDK generation:
   - **React Gen 1**: `Builder.registerComponent(dynamic(() => import(...)), { name, inputs, ... })` appended to `builder-registry.ts`. Import path is relative to the registry (or uses the project's path alias).
   - **React Gen 2 / Vue Gen 2 / Svelte / Solid / React Native**: append an entry to the exported `customComponents` array with `{ component: <imported component>, name, inputs, ... }`. Use a standard static import (dynamic import is not required — the registry is already a client-side module).
   - **Qwik Gen 2**: append to the `CUSTOM_COMPONENTS` array. Use `component$` imports.
   - **Angular Gen 2**: append to the `CUSTOM_COMPONENTS` array with `{ component: SomeComponent, name, inputs, ... }`. The component must be a standalone Angular component (or declared in an Angular module that Builder has access to).

   See [references/examples.md](references/examples.md) for end-to-end examples in each SDK.

4. **Optionally update the showcase page.** If the app has a showcase page (conventionally `app/page.tsx`, `pages/index.vue`, `src/routes/+page.svelte`, etc.) with a "Component Showcase" pattern, add the component with sample data. If the homepage is not a showcase, skip.

5. **Guide verification.** Tell the user:
   - Deploy the updated app (or ensure the preview URL is reachable)
   - Open Builder.io → Publish space → Visual Editor
   - Insert tab → Custom Components → look for the registered component
   - Drag it onto the canvas and confirm inputs appear
   - If the component doesn't appear: check that the registry is imported/passed to the Builder content renderer, the import path is correct, and the app is deployed with the API key set in the environment.

## Workflow 3: Bulk Register Components

Scan a directory and register all unregistered components. **Use parallel sub-agents** to analyze multiple components simultaneously.

### Step 1: Scan

Find component files for the detected framework:
- React / React Native / Solid: `.tsx`, `.jsx`
- Vue / Nuxt: `.vue`
- Svelte: `.svelte`
- Qwik: `.tsx` (Qwik uses TSX)
- Angular: `.component.ts`

Skip `*.test.*`, `*.spec.*`, `*.stories.*`, `*.story.*`, `*.mock.*`, `*.d.ts`, and barrel files (`index.{ts,tsx,js}` that only re-export). Check the registry file to identify already-registered components.

### Step 2: Analyze in parallel (sub-agents)

For each UNREGISTERED component, **spawn a sub-agent** to analyze it. All sub-agents run in parallel.

Each sub-agent receives:
- The component file path
- The detected framework and SDK (so it emits the correct registration shape)
- The type mapping rules from [references/sdk-reference.md](references/sdk-reference.md)
- The examples from [references/examples.md](references/examples.md)

Each sub-agent does:
1. Read the component file
2. Parse the exported props / inputs (following imports if needed)
3. Map each prop to a Builder input
4. Generate the registration code block in the shape appropriate for the target SDK
5. Return the registration code plus a summary (component name, input count, warnings)

Spawn all sub-agents in a single message so they run in parallel.

### Step 3: Assemble registrations (serial)

After all sub-agents complete:

1. Review each registration for correctness (heed sub-agent warnings)
2. Append registrations to the registry file. For Gen 1 React, append `Builder.registerComponent(...)` calls. For Gen 2 SDKs, append entries to the exported `customComponents` / `CUSTOM_COMPONENTS` array. Add any missing top-level imports (e.g., `dynamic` from `next/dynamic` for Gen 1, or the imported component symbols for Gen 2).

This step must be serial because all registrations write to the same file.

### Step 4: Report results

Summarize: how many registered, skipped (already registered), and failed (with reasons). A sub-agent failure on one component does not block the others.

## Gotchas

Most common failure modes. Check here first when debugging.

### Universal (all frameworks)

1. **`list` and `object` inputs require `defaultValue`.** Without `defaultValue: []` (list) or `defaultValue: {}` (object), Builder errors when adding the component to a page.

2. **`enum` requires `type: "text"` with an `enum` array.** There is no `type: "enum"` in Builder. Using it causes the input to silently not render.

3. **API key must be in the deployment environment.** Local env files work locally but are not deployed. The user must add the API key variable (with the correct framework prefix — see the env-var table in Workflow 1 step 3) to their hosting platform's environment. #1 "it doesn't work in production" cause.

4. **CSP headers may block the visual editor.** Builder's editor loads the deployed site in an iframe. If the app sets `X-Frame-Options` or CSP `frame-ancestors`, it must allow `https://*.builder.io`.

5. **Missing the registry side-effect / customComponents prop.** For Gen 1 React, the `import "@/builder-registry"` side-effect is what triggers registration — if that import is missing from the Builder content wrapper, no custom components appear. For Gen 2 SDKs, the `customComponents` (or `CUSTOM_COMPONENTS`) array must be explicitly passed to `<Content>` / `<builder-content>` — if it's not passed, components don't appear. Verify this first when debugging missing components.

### React / Next.js

6. **Two separate `builder.init()` calls are correct (Next.js Gen 1).** The catch-all route uses `@builder.io/sdk` (server-side), and `builder-registry.ts` uses `@builder.io/react` (client-side). These are different packages. Both need initialization. Do NOT "fix" this by removing one.

7. **Dynamic import path is relative to `builder-registry.ts`.** If the registry is at the project root and the component is at `components/Hero/Hero.tsx`, the import is `./components/Hero/Hero`. Wrong paths register the component but render it blank.

8. **Double `BuilderDevTools` wrapping.** A known bug in older templates produces `BuilderDevTools()(BuilderDevTools()(nextConfig))`. Always check for existing wrapping before adding it.

9. **Next.js 15+ `params` is a Promise** and must be awaited. Next.js 14 uses `params` directly. Check `package.json`.

10. **`[...page]` does not handle `/`.** If the user needs Builder to manage the homepage, add Builder fetching to `app/page.tsx` separately, or switch to `[[...page]]` and remove `app/page.tsx`.

### Vue / Nuxt

11. **`fetchOneEntry` returns `null` when nothing is published.** Handle that in the route loader, otherwise the template errors. Render a 404 or fallback.

12. **Custom components must be registered via the `customComponents` prop** on `<Content>`. Importing the registry as a side-effect does not work in Gen 2 SDKs the way it does in Gen 1.

### Svelte / SvelteKit

13. **Env var must use `PUBLIC_` prefix**, otherwise SvelteKit will not expose it to the client. `BUILDER_API_KEY` will silently be undefined on the client.

14. **`<Content>` is imported from `@builder.io/sdk-svelte`**, not a named export with a different casing. Import mistakes here give confusing "component is not a function" errors.

### Qwik

15. **Use `component$` wrappers for custom components** before adding them to `CUSTOM_COMPONENTS`. Passing a non-Qwik component will break serialization.

16. **`fetchOneEntry` should be called inside `routeLoader$`** (or equivalent) so the fetch happens server-side. Calling it in a normal `component$` fetches on every client render.

### Angular

17. **Components passed to `CUSTOM_COMPONENTS` must be standalone** (Angular 15+) or declared in a module reachable by Builder's rendering context. Non-standalone components declared only in a lazy module will not render.

18. **Angular 17+ is required for Gen 2 SDK.** For Angular 16 or earlier, fall back to `@builder.io/angular` (Gen 1), which has reduced feature support (no SSR, partial state support, partial locales).

### React Native

19. **No DOM, no iframe.** The visual editor preview cannot run the React Native app itself — the user must preview in the Builder editor's web preview mode, then test the registered component by building/running the RN app normally. Set expectations.

20. **Images and fonts require explicit handling.** Builder's web image block behavior does not translate 1:1 to RN; test image components early.

## When to Use What

| Need | Tool | Why |
|------|------|-----|
| Register components for Publish visual editor | **This skill** | Automates prop → Builder input mapping and framework-aware scaffolding |
| Help Fusion's AI understand your design system | **Component Indexing** (`npx @builder.io/dev-tools index-repo`) | Different purpose: improves Fusion code generation, not Publish registration |
| Project-wide coding conventions | **AGENTS.md** | Always loaded, good for conventions all AI tools should follow |
| Directory-scoped rules | **.builderrules** or **.builder/rules/** | Proximity-based, Builder-specific |
| Register components manually | **@builder.io/dev-tools UI** | Visual registration without this skill (Next.js, Vite, Gatsby only) |

## Anti-Patterns

- **Never assume Next.js or React.** Always run framework detection first.
- **Never install `@builder.io/react` for a Vue/Svelte/Qwik/Angular project.** Use the SDK from the detection table.
- **Never use `type: "enum"`.** Use `type: "text"` with an `enum` array.
- **Never skip `defaultValue` on list/object inputs.** Builder will error.
- **Never use `[[...page]]` if the user has a homepage** (Next.js App Router). It conflicts with `app/page.tsx`.
- **Never write API keys to a committed env file** (`.env` in frameworks that commit it — use `.env.local` or `.env.example` patterns).
- **Never wrap `BuilderDevTools()` twice.**
- **Never register event handlers, CSSProperties, `EventEmitter`, or raw HTML attributes as Builder inputs.**
- **Never remove either `builder.init()` call** in a Next.js Gen 1 setup. Server and client inits serve different purposes.
- **Never mix Gen 1 and Gen 2 SDK imports.** `@builder.io/react` and `@builder.io/sdk-react` are different packages with different APIs — pick one per project.

## Audit Checklist

After registering a component, verify:

- [ ] Framework detection ran and the SDK package matches the detection table
- [ ] Registry file uses the correct client directive / export shape for the detected SDK (e.g., `"use client"` for Next.js App Router Gen 1; `customComponents` array export for Gen 2 SDKs)
- [ ] Component import path resolves to the correct file
- [ ] All `list` inputs have `defaultValue: []`
- [ ] All `object` inputs have `defaultValue: {}`
- [ ] Enum props use `type: "text"` with `enum` array
- [ ] No event handlers, style objects, or raw HTML attributes in inputs
- [ ] Children / slots / `ng-content` are handled via `canHaveChildren: true`, not as an input
- [ ] Required props have `required: true`
- [ ] API key is set in both the local env file (with correct framework prefix) and the deployment environment
- [ ] For Gen 2 SDKs, the `customComponents` prop is passed to `<Content>` / `<builder-content>` wherever Builder content is rendered

## Reference Files

For the complete Builder input type mapping table (SDK-agnostic), see [references/sdk-reference.md](references/sdk-reference.md).

For per-framework scaffolding templates (registry file, route/page, env config, wrapper component, dev-tools config wrapping, `.builderrules`), see [references/scaffolding-templates.md](references/scaffolding-templates.md).

For end-to-end component registration examples in each supported SDK, see [references/examples.md](references/examples.md).

> **Note:** The reference files must be updated alongside this SKILL.md to include per-framework templates and examples. The previous versions covered only Next.js; they need to be expanded to cover all frameworks in the detection table. At a minimum, `scaffolding-templates.md` needs one section per framework in the table, and `examples.md` needs one end-to-end example per SDK.