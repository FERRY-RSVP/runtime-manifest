import { defineManifest as l } from "@rmc-toolkit/core";
import { createExternalMatcher as x, createImportMap as j } from "@rmc-toolkit/core";
const r = "19.2.8", e = "https://esm.sh", s = "https://assets.ferry.rsvp", i = `${s}/web-pages`, t = "https://assets.staging.ferry.rsvp", n = `${t}/web-pages`, v = l({
  namespace: "@ferryrsvp",
  // Slices are published as @ferryrsvp/web-<name>. slicePrefix lets
  // resolveRoute map a URL segment ("/booking") to the conventional specifier
  // (@ferryrsvp/web-booking/<entryFile>) by convention, without a route table.
  slicePrefix: "web-",
  // production catch-all; preview overrides via environments.preview.assetsOrigin.
  assetsOrigin: s,
  // Every esm.sh entry is version-pinned (frozen 2026-07-26 from the version
  // esm.sh served as "latest"). React and its ?deps= peers use the REACT
  // constant; bumping any library is a deliberate edit, caught by the parity test.
  exactImports: {
    // --- esm.sh: React singleton + React-dependent (react peer via ?deps=) ---
    "@esm.sh/react": `${e}/react@${r}`,
    "@esm.sh/react-dom": `${e}/react-dom@${r}`,
    "@esm.sh/react-dom/client": `${e}/react-dom@${r}/client`,
    "@esm.sh/react-router": `${e}/react-router@7.8.2?deps=react@${r}`,
    "@esm.sh/react-router-dom": `${e}/react-router-dom@7.8.2?deps=react@${r},react-dom@${r}`,
    "@esm.sh/@tanstack/react-query": `${e}/@tanstack/react-query@5.96.2?deps=react@${r}`,
    "react/jsx-runtime": `${e}/react@${r}/jsx-runtime`,
    "react/jsx-dev-runtime": `${e}/react@${r}/jsx-dev-runtime`,
    "@esm.sh/zustand": `${e}/zustand@5.0.14?deps=react@${r}`,
    "@esm.sh/react-responsive": `${e}/react-responsive@10.0.1?deps=react@${r}`,
    "@esm.sh/react-error-boundary": `${e}/react-error-boundary@6.1.2?deps=react@${r},react-dom@${r}`,
    "@esm.sh/react-hook-form": `${e}/react-hook-form@7.83.0?deps=react@${r}`,
    "@esm.sh/react-hook-form-persist": `${e}/react-hook-form-persist@3.0.0?deps=react@${r}`,
    "@esm.sh/@hookform/resolvers/zod": `${e}/@hookform/resolvers@5.5.3/zod?deps=react@${r},react-hook-form@7.83.0`,
    "@esm.sh/@radix-ui/themes": `${e}/@radix-ui/themes@3.3.0?deps=react@${r},react-dom@${r}/client`,
    "@esm.sh/@radix-ui/react-icons": `${e}/@radix-ui/react-icons@1.3.2?deps=react@${r}`,
    // React bindings for xstate. `deps` pins BOTH react and xstate: without the
    // xstate pin esm.sh resolves its own copy, and two actor runtimes in one page
    // means two machines and divergent state -- the same hazard the React
    // singleton rule exists for. Keep this version in step with @esm.sh/xstate.
    "@esm.sh/@xstate/react": `${e}/@xstate/react@6.1.0?deps=react@${r},xstate@5.33.4`,
    // --- esm.sh: standalone leaf libs (no react peer) ---
    "@esm.sh/luxon": `${e}/luxon@3.7.2`,
    "@esm.sh/@tanstack/query-persist-client-core": `${e}/@tanstack/query-persist-client-core@5.96.2`,
    "@esm.sh/@tanstack/query-sync-storage-persister": `${e}/@tanstack/query-sync-storage-persister@5.96.2`,
    "@esm.sh/prop-types": `${e}/prop-types@15.8.1`,
    "@esm.sh/zod": `${e}/zod@4.4.3`,
    "@esm.sh/date-fns/parse": `${e}/date-fns@4.4.0/parse`,
    "@esm.sh/date-fns/format": `${e}/date-fns@4.4.0/format`,
    "@esm.sh/immer": `${e}/immer@11.1.15`,
    "@esm.sh/zustand/middleware": `${e}/zustand@5.0.14/middleware`,
    "@esm.sh/zustand/react/shallow": `${e}/zustand@5.0.14/react/shallow`,
    "@esm.sh/@auth0/auth0-react": `${e}/@auth0/auth0-react@2.22.0`,
    "@esm.sh/@capacitor/app": `${e}/@capacitor/app@8.1.1`,
    "@esm.sh/@capacitor/browser": `${e}/@capacitor/browser@8.0.4`,
    "@esm.sh/libphonenumber-js": `${e}/libphonenumber-js@1.13.9`,
    "@esm.sh/xstate": `${e}/xstate@5.33.4`,
    "@esm.sh/validator/lib/isEmail": `${e}/validator@13.15.35/lib/isEmail`,
    "@esm.sh/@chenglou/pretext": `${e}/@chenglou/pretext@0.0.3`,
    "@esm.sh/@openreplay/tracker": `${e}/@openreplay/tracker@18.1.0`,
    // --- ferry: exact module URLs (production + preview variants) ---
    "@ferryrsvp/liknoss-client": {
      url: `${s}/liknoss-client/index.mjs`,
      environments: { preview: `${t}/liknoss-client/index.mjs` }
    },
    // Ferry-RSVP conventions layer (booking-intent, buildTimetableRequest) — a
    // subpath of the same package, distinct from the raw API client above.
    "@ferryrsvp/liknoss-client/ferryrsvp": {
      url: `${s}/liknoss-client/ferryrsvp/index.mjs`,
      environments: {
        preview: `${t}/liknoss-client/ferryrsvp/index.mjs`
      }
    },
    "@ferryrsvp/localization": {
      url: `${s}/web-localization/index.mjs`,
      environments: { preview: `${t}/web-localization/index.mjs` }
    },
    "@ferryrsvp/localization/react": {
      url: `${s}/web-localization/react.mjs`,
      environments: { preview: `${t}/web-localization/react.mjs` }
    },
    // Route availability (web-availability), a leaf runtime module. Additive and
    // safe: nothing imports it yet, so it resolves only once a consumer (web-trips,
    // in Plan 2) opts in. The `react` entry externalises the core, so both must
    // resolve. Goes live when web-availability is deployed to R2 and web-static
    // regenerates the import map.
    "@ferryrsvp/web-availability": {
      url: `${s}/web-availability/index.mjs`,
      environments: { preview: `${t}/web-availability/index.mjs` }
    },
    "@ferryrsvp/web-availability/react": {
      url: `${s}/web-availability/react.mjs`,
      environments: { preview: `${t}/web-availability/react.mjs` }
    },
    "@ferryrsvp/web-ux": {
      url: `${s}/web-ux/index.mjs`,
      environments: { preview: `${t}/web-ux/index.mjs` }
    },
    // Passkey authentication (ferry-authentication). Replaces the former
    // @ferryrsvp/web-auth Auth0 wrapper, removed in v3.0.0 once no slice
    // imported it (its repo was deleted).
    "@ferryrsvp/ferry-authentication-client": {
      url: `${s}/ferry-authentication-client/index.mjs`,
      environments: {
        preview: `${t}/ferry-authentication-client/index.mjs`
      }
    },
    // The React adapter externalises the client above, so both must resolve,
    // and to one instance each: two copies of the client would mean two auth
    // stores and divergent state across slices.
    "@ferryrsvp/ferry-authentication-react": {
      url: `${s}/ferry-authentication-react/index.mjs`,
      environments: {
        preview: `${t}/ferry-authentication-react/index.mjs`
      }
    },
    // Consent domain (ferry-consent), additive like the auth pair above. The
    // React adapter externalises the client, so both must resolve to one
    // instance each: two clients would mean two consent stores diverging
    // across slices.
    "@ferryrsvp/ferry-consent-client": {
      url: `${s}/ferry-consent-client/index.mjs`,
      environments: {
        preview: `${t}/ferry-consent-client/index.mjs`
      }
    },
    "@ferryrsvp/ferry-consent-react": {
      url: `${s}/ferry-consent-react/index.mjs`,
      environments: {
        preview: `${t}/ferry-consent-react/index.mjs`
      }
    }
  },
  // Trailing-slash prefix mappings, per environment. createImportMap emits each
  // as "@ferryrsvp/<name>/" -> "<origin>/". The "@ferryrsvp/" catch-all comes
  // from assetsOrigin (production) / environments.preview.assetsOrigin (preview).
  environments: {
    production: {
      sliceOrigins: {
        localization: `${s}/web-localization`,
        "web-ux": `${s}/web-ux`,
        "web-page": `${s}/web-page`,
        "web-home": i,
        "web-about": i,
        "web-support": i,
        "web-coming-soon": i
      }
    },
    preview: {
      assetsOrigin: t,
      sliceOrigins: {
        localization: `${t}/web-localization`,
        "web-ux": `${t}/web-ux`,
        "web-page": `${t}/web-page`,
        "web-home": n,
        "web-about": n,
        "web-support": n,
        "web-coming-soon": n
      }
    }
  }
}), o = "https://api.ferry.rsvp", c = "https://api.staging.ferry.rsvp", $ = "https://ask.ferry.rsvp", d = "https://ask.staging.ferry.rsvp", u = {
  production: {
    booking: `${o}/app/booking`,
    payments: `${o}/app/payments`,
    discovery: `${o}/app/discovery`,
    catalog: `${o}/v1`,
    ask: $
  },
  preview: {
    booking: `${c}/app/booking`,
    payments: `${c}/app/payments`,
    discovery: `${c}/app/discovery`,
    catalog: `${c}/v1`,
    ask: d
  }
};
function y(a) {
  return a.CF_PAGES_BRANCH ? a.CF_PAGES_BRANCH === "main" ? "production" : "preview" : a.GITHUB_REF_NAME && a.GITHUB_REF_NAME === "main" ? "production" : "preview";
}
function f(a) {
  return Object.fromEntries(
    Object.entries(u[a]).map(([p, m]) => [
      `import.meta.env.VITE_API_${p.toUpperCase()}`,
      JSON.stringify(m)
    ])
  );
}
export {
  u as apiBaseUrls,
  f as apiDefines,
  x as createExternalMatcher,
  j as createImportMap,
  v as manifest,
  y as resolveEnvironment
};
