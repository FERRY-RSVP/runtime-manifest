// Rendered segments: URL segments whose pages are rendered at build time by
// the slice that owns them, published to R2, composed into the shell at the
// edge (web-static's Pages Function) and hydrated in the browser.
//
// web-static generates its `_routes.json` includes from this list, so only
// these paths run the Function; its own code never names a slice. A segment
// maps to its slice by the same convention the browser uses
// (`slicePrefix`), and that slice must declare
// `"ferryrsvp": { "policy": "rendered-slice" }` (enforced in ci-workflows).
//
// Listing a segment before its slice publishes pages is safe: with no
// `pages/current.json` for the slice, the Function serves the plain shell.
//
// Design: web-discovery/docs/superpowers/specs/2026-12-15-slice-ssr-edge-composition-design.md
import { manifest } from "./manifest.js";

export const renderedSegments: readonly string[] = Object.freeze(["discovery"]);

/** The slice that publishes pages for `segment`, or null when it is not rendered. */
export function renderedSliceFor(segment: string): string | null {
  if (!renderedSegments.includes(segment)) return null;
  return `${manifest.namespace}/${manifest.slicePrefix ?? ""}${segment}`;
}
