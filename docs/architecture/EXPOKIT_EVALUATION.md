# ExpoKit evaluation for JMT Academy

**Reviewed:** 20 December 2026  
**Upstream:** https://expokit.in/  
**Source repository:** https://github.com/ExpoKit/ExpoKit  
**Decision:** Preserve ExpoKit as an approved option for a future native/Expo client. Do not install its CLI or React Native components into the current JMT Academy web application.

## What ExpoKit is

ExpoKit is an independent Expo/React Native source-copy UI kit, not a general React/Next.js component library and not the discontinued Expo SDK called ExpoKit. Its CLI copies typed React Native source into an Expo project; it does not provide web React components that can be dropped into this Next.js app. The upstream project also provides an MCP server for coding agents and an agent skill.

Official docs:
- Home: https://expokit.in/
- Introduction: https://expokit.in/docs
- Installation: https://expokit.in/docs/installation
- AI and MCP: https://expokit.in/docs/mcp
- Terms: https://expokit.in/terms
- Upstream agent skill: https://github.com/ExpoKit/ExpoKit/blob/main/skills/expokit/SKILL.md

## JMT compatibility finding

The canonical JMT repository's current `package.json` identifies a Next.js 15 / React 19 / TypeScript web application. Its runtime dependencies include Next, React, React DOM and Supabase; it has no Expo or React Native app, Expo SDK, Expo Router, or React Native dependency. The README likewise describes a Next.js web platform.

Therefore:
- ExpoKit's React Native components are not compatible drop-ins for existing JMT web pages.
- Running `npx @expokit/cli@latest init` at the JMT repository root would be the wrong action: it would mutate the web app's project configuration and create an ExpoKit setup where there is no Expo app.
- Do not install `expokit` as an npm dependency. ExpoKit's intended model is copying component source into a real Expo app.
- Do not add Expo dependencies, an Expo app, or the ExpoKit MCP server to the current web app merely to claim integration.

## Useful capabilities for a future mobile client

If JMT later approves a separate Expo companion app, ExpoKit may accelerate implementation of:
- Accessible mobile inputs, buttons, OTP, dialogs, sheets, pickers and navigation controls.
- Student Today cards, progress and revision visualizations.
- Charts and responsive mobile screens.
- Shared light/dark theming and touch-oriented interactions.

The official docs describe TypeScript components, Expo SDK 55+, Expo Go compatibility for most items, and accessible labels/roles and 44pt touch targets. These are vendor statements; each selected component must still be inspected and tested on supported devices and assistive technologies.

## Licensing and cost guardrails

- Upstream states that the free core components and `expo-charts` are MIT-licensed.
- Pro components, blocks and templates are separately paid; they are not included in the public source repository.
- JMT's no-new-spend rule remains in force. Use only free, MIT-licensed items unless the owner separately authorizes a specific purchase. Never request or store an ExpoKit account token in chat.
- The ExpoKit name/logo are not licensed as JMT branding. Do not redistribute the copied source as a competing UI kit/template.

## Agent integration

The upstream repository includes `skills/expokit/SKILL.md`; a copy is preserved at `.agents/skills/expokit/SKILL.md` in this repository for future coding agents. This is a repository-local skill file, not an installation into ChatGPT's runtime.

ExpoKit documents the following project-scoped MCP setup for an actual Expo app:

```bash
npx @expokit/cli@latest mcp
```

The corresponding project config is:

```json
{
  "mcpServers": {
    "expokit": {
      "command": "npx",
      "args": ["-y", "@expokit/cli@latest", "mcp"]
    }
  }
}
```

Do not add this configuration to the JMT Next.js root now. Enable it only in a separately scoped Expo app where the MCP server is useful. The official docs say the local MCP server reads the CLI-bundled registry and does not use the network or a Pro token for its normal catalog functions.

## Verification and caveats

- Reviewed the live ExpoKit homepage, introduction, AI/MCP docs, public GitHub repository, upstream skill, package metadata and JMT's canonical `package.json` and README.
- ExpoKit's displayed component counts are not consistent across the homepage and documentation (the homepage hero and FAQ report different counts). Treat aggregate catalog counts as approximate; inspect the individual item's current metadata before selecting it.
- No ExpoKit CLI was run, no npm dependency or project config was changed, and no Pro item or paid service was used.
- No product implementation is claimed. This is an evaluated and preserved integration option.

## Adoption gate

Before using ExpoKit in product code:
1. Create or identify a separately scoped Expo app and confirm its Expo SDK version meets the current ExpoKit requirement.
2. Review the exact free item metadata, source, peer dependencies, license and platform/Expo Go badge.
3. Check whether the component can satisfy JMT's accessibility, Bengali localization, RTL-readiness where applicable, responsive layout, reduced-motion and offline requirements.
4. Add only the selected free component(s) from the Expo app root; review every generated file and dependency diff.
5. Test on Android devices representative of JMT students, including low-memory/low-bandwidth conditions, keyboard behavior, screen readers and light/dark themes.
6. Keep all authentication, payment, enrollment and learning authorization logic in the existing trusted backend. ExpoKit is presentation code, not a security or data layer.
