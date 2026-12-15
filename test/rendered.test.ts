import { describe, it, expect } from "vitest";
import { renderedSegments, renderedSliceFor } from "../src/index.js";

describe("renderedSegments", () => {
  it("lists discovery as the only rendered segment", () => {
    expect([...renderedSegments]).toEqual(["discovery"]);
  });

  it("renderedSegments is frozen", () => {
    expect(Object.isFrozen(renderedSegments)).toBe(true);
  });

  // web-static routes /<lang>/<segment> and /<lang>/<segment>/* to its edge
  // composer. A segment shaped like a locale prefix ("en", "fr") would route
  // a whole language's pages through the Function instead.
  it("segments are lowercase slugs and not locale codes", () => {
    for (const segment of renderedSegments) {
      expect(segment).toMatch(/^[a-z0-9-]+$/);
      expect(segment).not.toHaveLength(2);
    }
    expect(new Set(renderedSegments).size).toBe(renderedSegments.length);
  });
});

describe("renderedSliceFor", () => {
  it("maps a segment to its slice by the manifest's slicePrefix", () => {
    expect(renderedSliceFor("discovery")).toBe("@ferryrsvp/web-discovery");
    expect(renderedSliceFor("booking")).toBeNull();
    expect(renderedSliceFor("")).toBeNull();
  });
});
