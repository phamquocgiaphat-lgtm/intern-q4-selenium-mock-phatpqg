# the-internet-automation

Selenium WebDriver + TypeScript automation testing framework for `https://the-internet.herokuapp.com/`, modeled after `automation-ts-core`.

## Quick Reference

- Run all tests: `npm test`
- Run single spec: `npm test -- src/tests/specs/form-authentication.spec.ts`
- Watch mode: `npm run test:watch`
- Coverage: `npm run test:coverage`
- Type-check: `npm run build`
- Lint check: `npm run lint`
- Lint + Prettier auto-fix: `npm run fix`
- Run smoke entry point: `npm run main`
- Generate Allure HTML report: `npm run allure:generate`

## Architecture Overview

1. **Core Facade (`src/lib/helpers/helper.ts`)**: Three-layer static facade (`Helper` -> `CommonHelper` / `SeleniumHelper` -> `_*-helper.ts`).
2. **Domain Wrappers (`src/lib/contexts/`)**: `BaseElement`, `EC`, and `ActionChain` exported via `src/lib/contexts/context-test.ts`.
3. **Config & Schemas (`src/config/`, `src/lib/schema/`, `src/lib/settings/`)**: JSON driver config (`src/config/the-internet-app.json`) validated at runtime via Zod (`zDriver`).
4. **Page Objects (`src/pages/`)**: `BasePage` and feature page objects (`_<feature>-page.ts`), exported through `src/pages/page.ts`. All locators use `By.xpath` and `BaseElement`.
5. **Test Specs (`src/tests/specs/`)**: Jest ESM specs wrapped with `AllureSelenium.log()` and `AllureSelenium.resetLog()`.
6. **Harness & Rules (`.claude/rules/`, `.claude/skills/`, `HARNESS.md`)**: Rules and templates allowing AI assistants to generate compliant Page Objects + specs from just a feature name.

## Rules Index

- `.claude/rules/architecture-constraints.md` — Layer boundaries and barrel sync rules
- `.claude/rules/coding-conventions.md` — TypeScript, ESLint, Prettier, JSDoc, `@/` import alias
- `.claude/rules/file-naming.md` — `_` prefix private files and `kebab-case` rules
- `.claude/rules/page-object-conventions.md` — Page Object structure and `BaseElement` usage
- `.claude/rules/testing-conventions.md` — Jest ESM, AAA, `// Data` block, setup/teardown
- `.claude/rules/allure-logging.md` — `AllureSelenium.log` step logging rules
- `.claude/rules/ref-the-internet-app.md` — Live-verified selectors & behaviors for all 44 pages on `the-internet.herokuapp.com`
- `.claude/skills/scaffold-feature-test/SKILL.md` — Workflow to scaffold a new feature test
