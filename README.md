# @ferryrsvp/runtime-manifest

The single source of truth for Ferry RSVP's import map, expressed as an
[rmc-toolkit](https://github.com/runtime-module-composition/rmc-toolkit) manifest.

## Usage

```ts
import { manifest, createImportMap } from "@ferryrsvp/runtime-manifest";

const importMap = createImportMap(manifest, { environment: "production" });
```

### Rendered segments

`renderedSegments` (currently `["discovery"]`) lists the URL segments whose
pages are rendered at build time by the slice that owns them and composed into
the shell at the edge; `renderedSliceFor(segment)` names that slice
(`@ferryrsvp/web-discovery`). web-static routes exactly these paths to its
edge Function. See the [design](https://github.com/FERRY-RSVP/web-discovery/blob/main/docs/superpowers/specs/2026-12-15-slice-ssr-edge-composition-design.md).

## Consumption model

- **Host (web-static)** consumes the full manifest to generate the import map.
  All version/URL churn is absorbed here — bump a dependency, regenerate the
  map, redeploy the host only.
- **Slices** externalize by the prefix convention and resolve specifiers at
  runtime from the host's import map. They do not pin or bump this package for
  routine version changes.

## Distribution

Consumed as a private git dependency (ships prebuilt ESM — no build on install):

```json
"@ferryrsvp/runtime-manifest": "github:FERRY-RSVP/runtime-manifest#semver:*"
```

Promote a release by pushing a new `vX.Y.Z` git tag.

## Development

```bash
npm install
npm test      # import-map parity gate
npm run build # regenerate build/runtime-manifest
```

Rebuild and commit `build/` whenever `src/` changes.
