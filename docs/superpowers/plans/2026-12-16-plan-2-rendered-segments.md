# Plan 2 of 5: runtime-manifest — `renderedSegments`

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** runtime-manifest exports `renderedSegments`, the list of URL segments whose pages are published by a rendered slice, so web-static can route exactly those paths to its edge composer without naming any slice in its own code.

**Architecture:** A new module, `src/rendered.ts`, exports a frozen array and a pure helper. The helper maps a segment to the slice that owns it by the same convention the browser uses (`slicePrefix: "web-"`). It is re-exported from `src/index.ts`. This is a MINOR release (`4.1.0`): additive, and the import map doesn't change.

**Tech Stack:** TypeScript, Vite library build, Vitest.

**Spec:** `web-discovery/docs/superpowers/specs/2026-12-15-slice-ssr-edge-composition-design.md`, "Calls made in this design": Function routing via a `renderedSegments` list in runtime-manifest; §2 (edge composer), §7.

**Repo:** `repos/runtime-manifest`. Worktree `repos/.task-worktrees/runtime-manifest/rendered-segments`, branch `feat/rendered-segments` from `origin/main`.

## Global Constraints

- Export name, exactly: `renderedSegments`, value `["discovery"]`, `readonly string[]`, frozen.
- Helper: `renderedSliceFor(segment: string): string | null` returns `@ferryrsvp/web-<segment>` for a listed segment and `null` otherwise. The prefix comes from `manifest.slicePrefix` (do not hard-code `"web-"` a second time).
- Segments match `^[a-z0-9-]+$` and are unique.
- No import-map change: `test/import-map-parity.test.ts` must pass unchanged.
- Version `4.1.0` in `package.json` (MINOR per `VERSIONING.md`: additive build-time value).
- Adding a segment before its slice publishes pages is safe. The edge Function serves the plain shell when a slice has no `pages/current.json` (spec §2 step 5), so this list can ship ahead of plan 4.

## Review Focus

1. **A consumer mutating the exported array** (`renderedSegments.push("x")`). Expected: it throws in strict mode, and the list stays `["discovery"]`. Test: `renderedSegments is frozen`.
2. **A segment with a slash, uppercase or a locale-like value** (`"en"`). Expected: the validation test fails. A locale segment would make web-static route every page of that locale to the Function. Test: `segments are lowercase slugs and not locale codes`.
3. **A built package missing the new export** (the `vite build` output re-exports from `index.ts`). Expected: `build/runtime-manifest/index.mjs` exports `renderedSegments`. Checked in Task 1, Step 6.

---

### Task 1: `renderedSegments` and `renderedSliceFor`

**Files:**
- Create: `src/rendered.ts`
- Create: `test/rendered.test.ts`
- Modify: `src/index.ts` (re-export)
- Modify: `package.json` (`"version": "4.1.0"`)
- Modify: `README.md` (one short "Rendered segments" section under Usage)

**Interfaces:**
- Produces: `export const renderedSegments: readonly string[]` and `export function renderedSliceFor(segment: string): string | null`, both importable from `@ferryrsvp/runtime-manifest`.
- Consumed later by web-static (plan 5), which generates `_routes.json` includes for `/<lang>/<segment>`, `/<lang>/<segment>/*` and the unprefixed `/<segment>` forms from this list.

- [ ] **Step 1: Write the failing tests** in `test/rendered.test.ts`, importing from `../src/index.js`:
  - `lists discovery as the only rendered segment`: `expect([...renderedSegments]).toEqual(["discovery"])`.
  - `renderedSegments is frozen`: `expect(Object.isFrozen(renderedSegments)).toBe(true)`.
  - `segments are lowercase slugs and not locale codes`: every entry matches `/^[a-z0-9-]+$/`, entries are unique, and none has length 2 (the shape of an enabled-locale prefix such as `en`, `el`, `fr`).
  - `maps a segment to its slice by the manifest's slicePrefix`: `renderedSliceFor("discovery")` is `"@ferryrsvp/web-discovery"`; `renderedSliceFor("booking")` is `null`; `renderedSliceFor("")` is `null`.
- [ ] **Step 2: Run them and see them fail**
  Run: `npx vitest run test/rendered.test.ts`
  Expected: FAIL, `renderedSegments` is not exported.
- [ ] **Step 3: Implement `src/rendered.ts`.** Write `renderedSegments = Object.freeze(["discovery"] as const)`, typed `readonly string[]`, and `renderedSliceFor`, which builds `${manifest.namespace}/${manifest.slicePrefix}${segment}` for listed segments. Add a header comment explaining:
  - what "rendered" means
  - that web-static routes these segments to its edge composer
  - that a slice publishing pages for a segment must also declare `"policy": "rendered-slice"` (ci-workflows)

  Then re-export both from `src/index.ts`.
- [ ] **Step 4: Run them and see them pass**
  Run: `npx vitest run test/rendered.test.ts`
  Expected: PASS.
- [ ] **Step 5: Run the full suite and typecheck**
  Run: `npm test && npm run typecheck`
  Expected: all PASS, including `import-map-parity` unchanged.
- [ ] **Step 6: Check the built package**
  Run: `npm run build && node -e "import('./build/runtime-manifest/index.mjs').then(m => console.log(JSON.stringify(m.renderedSegments), m.renderedSliceFor('discovery')))"`
  Expected: `["discovery"] @ferryrsvp/web-discovery`.
- [ ] **Step 7: Bump the version and add the README section.** Set `"version": "4.1.0"` in `package.json`. Add a README "Rendered segments" section: two sentences on what the list is and who reads it, with a link to the spec.
- [ ] **Step 8: Commit**
  ```bash
  git add src/rendered.ts src/index.ts test/rendered.test.ts package.json README.md docs/superpowers/plans
  git commit -m "feat: export renderedSegments for edge-composed slices (4.1.0)"
  ```

### Task 2: PR and release

- [ ] **Step 1:** Open the PR against `main`.
- [ ] **Step 2 (after merge, with the owner's go-ahead):** Tag the merge commit `v4.1.0` and push the tag. `major-tag.yml` then moves `v4` to it, and consumers pinned to `#v4` pick it up on their next `npm update @ferryrsvp/runtime-manifest`.
