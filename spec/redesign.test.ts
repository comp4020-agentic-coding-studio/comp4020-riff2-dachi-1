import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { JSDOM } from "jsdom";
import { describe, expect, it } from "vitest";

// This week's brief: redesign a real organisation's site (FFmpeg,
// https://ffmpeg.org) with their real content "restructured and rewritten,
// not pasted wholesale". These tests check the contract, not the prose:
// the navigation is genuinely smaller than the original, the real
// organisation is linked and disclosed, and specific real facts appear —
// while specific verbatim strings from the original pages do not.

const PAGES = ["index.html", "about.html", "community.html", "legal.html", "redesign.html"];

function loadPage(name: string) {
  return new JSDOM(readFileSync(resolve("dist", name), "utf8")).window.document;
}

describe("every page", () => {
  for (const name of PAGES) {
    describe(name, () => {
      const doc = loadPage(name);

      it("keeps the primary nav to a handful of grouped items, not the original's ~20", () => {
        const nav = doc.querySelector('nav[aria-label="Primary"]');
        expect(nav).toBeTruthy();
        const links = nav!.querySelectorAll("a");
        expect(links.length).toBeLessThanOrEqual(6);
      });

      it("discloses that this is an unofficial redesign", () => {
        expect(doc.body.textContent).toMatch(/unofficial/i);
      });

      it("links back to the real organisation's site", () => {
        const links = Array.from(doc.querySelectorAll<HTMLAnchorElement>("a"));
        expect(links.some((a) => a.getAttribute("href") === "https://ffmpeg.org")).toBe(true);
      });
    });
  }
});

describe("redesign.html: the required critique page", () => {
  const doc = loadPage("redesign.html");
  const text = doc.body.textContent ?? "";

  it("names the real organisation and links to it", () => {
    expect(text).toMatch(/FFmpeg/);
    expect(
      Array.from(doc.querySelectorAll<HTMLAnchorElement>("a")).some(
        (a) => a.href === "https://ffmpeg.org/" || a.getAttribute("href") === "https://ffmpeg.org",
      ),
    ).toBe(true);
  });

  it("states reasoning for liking the organisation", () => {
    expect(text).toMatch(/why i like ffmpeg/i);
  });

  it("critiques what the current site gets wrong, with specifics", () => {
    expect(text).toMatch(/what the current site gets wrong/i);
    // A generic complaint isn't enough — the critique should name something
    // concrete a reader could go and verify on the real site.
    expect(text).toMatch(/navigation/i);
  });
});

describe("real information, rewritten not pasted", () => {
  it("about.html states the real library breakdown, in a table rather than the original's prose paragraph", () => {
    const doc = loadPage("about.html");
    expect(doc.body.textContent).toMatch(/libavcodec/);
    expect(doc.querySelectorAll("table").length).toBeGreaterThan(0);
  });

  it("community.html states real mailing lists and IRC channels", () => {
    const text = loadPage("community.html").body.textContent ?? "";
    expect(text).toMatch(/ffmpeg-user/);
    expect(text).toMatch(/#ffmpeg-devel/);
  });

  it("legal.html states the real licence and fiscal sponsor", () => {
    const text = loadPage("legal.html").body.textContent ?? "";
    expect(text).toMatch(/LGPL/);
    expect(text).toMatch(/Software in the Public Interest/);
  });

  // Verbatim strings lifted directly from the real ffmpeg.org pages fetched
  // for this redesign (About, Contact, Legal) — if any of these show up in
  // the built site, content was pasted rather than rewritten.
  const VERBATIM_ORIGINALS = [
    "The FFmpeg project tries to provide the best technically possible",
    "Please follow the netiquette when posting on FFmpeg mailing lists",
    "Legal issues are a constant source of questions and confusion",
    "Wherever the question of",
  ];

  it("does not contain verbatim text lifted from the original site", () => {
    for (const name of PAGES) {
      const html = readFileSync(resolve("dist", name), "utf8");
      for (const phrase of VERBATIM_ORIGINALS) {
        expect(html.includes(phrase), `${name} contains verbatim original text: "${phrase}"`).toBe(
          false,
        );
      }
    }
  });
});
