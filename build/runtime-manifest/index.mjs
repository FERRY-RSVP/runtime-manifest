import { createExternalMatcher as e, createImportMap as t, defineManifest as n } from "@rmc-toolkit/core";
// src/manifest.ts
var r = "19.2.8", i = "https://esm.sh", a = "https://assets.ferry.rsvp", o = `${a}/web-pages`, s = "https://assets.staging.ferry.rsvp", c = `${s}/web-pages`, l = n({
	namespace: "@ferryrsvp",
	slicePrefix: "web-",
	assetsOrigin: a,
	exactImports: {
		"@esm.sh/react": `${i}/react@${r}`,
		"@esm.sh/react-dom": `${i}/react-dom@${r}`,
		"@esm.sh/react-dom/client": `${i}/react-dom@${r}/client`,
		"@esm.sh/react-router": `${i}/react-router@7.8.2?deps=react@${r}`,
		"@esm.sh/react-router-dom": `${i}/react-router-dom@7.8.2?deps=react@${r},react-dom@${r}`,
		"@esm.sh/@tanstack/react-query": `${i}/@tanstack/react-query@5.96.2?deps=react@${r}`,
		"react/jsx-runtime": `${i}/react@${r}/jsx-runtime`,
		"react/jsx-dev-runtime": `${i}/react@${r}/jsx-dev-runtime`,
		"@esm.sh/zustand": `${i}/zustand@5.0.14?deps=react@${r}`,
		"@esm.sh/react-responsive": `${i}/react-responsive@10.0.1?deps=react@${r}`,
		"@esm.sh/react-error-boundary": `${i}/react-error-boundary@6.1.2?deps=react@${r},react-dom@${r}`,
		"@esm.sh/react-hook-form": `${i}/react-hook-form@7.83.0?deps=react@${r}`,
		"@esm.sh/react-hook-form-persist": `${i}/react-hook-form-persist@3.0.0?deps=react@${r}`,
		"@esm.sh/@hookform/resolvers/zod": `${i}/@hookform/resolvers@5.5.3/zod?deps=react@${r},react-hook-form@7.83.0`,
		"@esm.sh/@radix-ui/themes": `${i}/@radix-ui/themes@3.3.0?deps=react@${r},react-dom@${r}/client`,
		"@esm.sh/@radix-ui/react-icons": `${i}/@radix-ui/react-icons@1.3.2?deps=react@${r}`,
		"@esm.sh/@xstate/react": `${i}/@xstate/react@6.1.0?deps=react@${r},xstate@5.33.4`,
		"@esm.sh/luxon": `${i}/luxon@3.7.2`,
		"@esm.sh/@tanstack/query-persist-client-core": `${i}/@tanstack/query-persist-client-core@5.96.2`,
		"@esm.sh/@tanstack/query-sync-storage-persister": `${i}/@tanstack/query-sync-storage-persister@5.96.2`,
		"@esm.sh/prop-types": `${i}/prop-types@15.8.1`,
		"@esm.sh/zod": `${i}/zod@4.4.3`,
		"@esm.sh/date-fns/parse": `${i}/date-fns@4.4.0/parse`,
		"@esm.sh/date-fns/format": `${i}/date-fns@4.4.0/format`,
		"@esm.sh/immer": `${i}/immer@11.1.15`,
		"@esm.sh/zustand/middleware": `${i}/zustand@5.0.14/middleware`,
		"@esm.sh/zustand/react/shallow": `${i}/zustand@5.0.14/react/shallow`,
		"@esm.sh/@auth0/auth0-react": `${i}/@auth0/auth0-react@2.22.0`,
		"@esm.sh/@capacitor/app": `${i}/@capacitor/app@8.1.1`,
		"@esm.sh/@capacitor/browser": `${i}/@capacitor/browser@8.0.4`,
		"@esm.sh/libphonenumber-js": `${i}/libphonenumber-js@1.13.9`,
		"@esm.sh/xstate": `${i}/xstate@5.33.4`,
		"@esm.sh/validator/lib/isEmail": `${i}/validator@13.15.35/lib/isEmail`,
		"@esm.sh/@chenglou/pretext": `${i}/@chenglou/pretext@0.0.3`,
		"@esm.sh/@openreplay/tracker": `${i}/@openreplay/tracker@18.1.0`,
		"@ferryrsvp/liknoss-client": {
			url: `${a}/liknoss-client/index.mjs`,
			environments: { preview: `${s}/liknoss-client/index.mjs` }
		},
		"@ferryrsvp/liknoss-client/ferryrsvp": {
			url: `${a}/liknoss-client/ferryrsvp/index.mjs`,
			environments: { preview: `${s}/liknoss-client/ferryrsvp/index.mjs` }
		},
		"@ferryrsvp/localization": {
			url: `${a}/web-localization/index.mjs`,
			environments: { preview: `${s}/web-localization/index.mjs` }
		},
		"@ferryrsvp/localization/react": {
			url: `${a}/web-localization/react.mjs`,
			environments: { preview: `${s}/web-localization/react.mjs` }
		},
		"@ferryrsvp/web-availability": {
			url: `${a}/web-availability/index.mjs`,
			environments: { preview: `${s}/web-availability/index.mjs` }
		},
		"@ferryrsvp/web-availability/react": {
			url: `${a}/web-availability/react.mjs`,
			environments: { preview: `${s}/web-availability/react.mjs` }
		},
		"@ferryrsvp/web-ux": {
			url: `${a}/web-ux/index.mjs`,
			environments: { preview: `${s}/web-ux/index.mjs` }
		},
		"@ferryrsvp/ferry-authentication-client": {
			url: `${a}/ferry-authentication-client/index.mjs`,
			environments: { preview: `${s}/ferry-authentication-client/index.mjs` }
		},
		"@ferryrsvp/ferry-authentication-react": {
			url: `${a}/ferry-authentication-react/index.mjs`,
			environments: { preview: `${s}/ferry-authentication-react/index.mjs` }
		},
		"@ferryrsvp/ferry-consent-client": {
			url: `${a}/ferry-consent-client/index.mjs`,
			environments: { preview: `${s}/ferry-consent-client/index.mjs` }
		},
		"@ferryrsvp/ferry-consent-react": {
			url: `${a}/ferry-consent-react/index.mjs`,
			environments: { preview: `${s}/ferry-consent-react/index.mjs` }
		}
	},
	environments: {
		production: { sliceOrigins: {
			localization: `${a}/web-localization`,
			"web-ux": `${a}/web-ux`,
			"web-page": `${a}/web-page`,
			"web-home": o,
			"web-about": o,
			"web-support": o,
			"web-coming-soon": o
		} },
		preview: {
			assetsOrigin: s,
			sliceOrigins: {
				localization: `${s}/web-localization`,
				"web-ux": `${s}/web-ux`,
				"web-page": `${s}/web-page`,
				"web-home": c,
				"web-about": c,
				"web-support": c,
				"web-coming-soon": c
			}
		}
	}
}), u = "https://api.ferry.rsvp", d = "https://api.staging.ferry.rsvp", f = {
	production: {
		booking: `${u}/app/booking`,
		payments: `${u}/app/payments`,
		discovery: `${u}/app/discovery`,
		catalog: `${u}/v1`,
		ask: "https://ask.ferry.rsvp"
	},
	preview: {
		booking: `${d}/app/booking`,
		payments: `${d}/app/payments`,
		discovery: `${d}/app/discovery`,
		catalog: `${d}/v1`,
		ask: "https://ask.staging.ferry.rsvp"
	}
};
// src/environment.ts
function p(e) {
	return e.CF_PAGES_BRANCH ? e.CF_PAGES_BRANCH === "main" ? "production" : "preview" : e.GITHUB_REF_NAME && e.GITHUB_REF_NAME === "main" ? "production" : "preview";
}
function m(e) {
	return Object.fromEntries(Object.entries(f[e]).map(([e, t]) => [`import.meta.env.VITE_API_${e.toUpperCase()}`, JSON.stringify(t)]));
}
// src/rendered.ts
var h = Object.freeze(["discovery"]);
function g(e) {
	return h.includes(e) ? `${l.namespace}/${l.slicePrefix ?? ""}${e}` : null;
}
export { f as apiBaseUrls, m as apiDefines, e as createExternalMatcher, t as createImportMap, l as manifest, h as renderedSegments, g as renderedSliceFor, p as resolveEnvironment };
