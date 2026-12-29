import { describe, expect, test } from "bun:test";
import { postRedirectPath } from "./post-redirect";

describe("postRedirectPath", () => {
  test("redirects to the published translation slug", () => {
    expect(
      postRedirectPath("id", "english-slug", { translatedSlug: "id-slug" }),
    ).toBe("/id/blog/id-slug");
    expect(
      postRedirectPath("en", "indonesian-slug", { translatedSlug: "en-slug" }),
    ).toBe("/en/blog/en-slug");
  });

  test("falls back to the journal index when no translation is published", () => {
    expect(
      postRedirectPath("id", "english-slug", { translatedSlug: null }),
    ).toBe("/id/blog");
    expect(
      postRedirectPath("en", "indonesian-slug", { translatedSlug: null }),
    ).toBe("/en/blog");
  });

  test("returns null when no post in another language has the slug", () => {
    expect(postRedirectPath("id", "unknown", null)).toBeNull();
    expect(postRedirectPath("en", "unknown", null)).toBeNull();
  });

  test("never redirects to the same URL", () => {
    expect(
      postRedirectPath("id", "same-slug", { translatedSlug: "same-slug" }),
    ).toBe("/id/blog");
    expect(
      postRedirectPath("en", "same-slug", { translatedSlug: "same-slug" }),
    ).toBe("/en/blog");
  });
});
