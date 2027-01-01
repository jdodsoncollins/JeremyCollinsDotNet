import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { CODABLE_GUIDES, CODABLE_GUIDES_BASE } from "../lib/codable-guides.ts";

test("llms.txt exists for answer engines", () => {
  const text = fs.readFileSync("public/llms.txt", "utf8");

  assert.match(text, /^# Jeremy Collins/m);
  assert.match(text, /https:\/\/jeremycollins\.net\/resume/);
  assert.match(text, /Codable/);
  assert.match(text, /llms-full\.txt/);
});

test("llms-full.txt exists for answer engines", () => {
  const text = fs.readFileSync("public/llms-full.txt", "utf8");

  assert.match(text, /^# Jeremy Collins/m);
  assert.match(text, /Webflow/);
  assert.match(text, /Codable/);
  assert.match(text, /jeremy@jeremycollins\.net/);
});

test("Codable summaries link to the published guide inventory", () => {
  const paths = [CODABLE_GUIDES_BASE, ...CODABLE_GUIDES.map((guide) => `${CODABLE_GUIDES_BASE}/${guide.slug}`)];
  for (const file of ["public/llms.txt", "public/llms-full.txt"]) {
    const text = fs.readFileSync(file, "utf8");
    for (const path of paths) {
      assert.ok(text.includes(`https://jeremycollins.net${path}`), `${file} links to ${path}`);
    }
  }
});

test("home JSON-LD describes the person, site, and launched apps", () => {
  const schema = fs.readFileSync("lib/json-ld.ts", "utf8");
  const home = fs.readFileSync("app/page.tsx", "utf8");

  assert.match(schema, /"@type": "Person"/);
  assert.match(schema, /"@id": personId/);
  assert.match(schema, /givenName: "Jeremy"/);
  assert.match(schema, /SoftwareApplication/);
  assert.match(schema, /WebSite/);
  assert.match(schema, /FAQPage/);
  assert.match(schema, /Who is Jeremy Collins/);
  assert.match(schema, /Codable/);
  assert.match(schema, /TabForge/);
  assert.match(schema, /Paper & Grain/);
  assert.doesNotMatch(schema, /Codeatrophy/);
  assert.match(home, /homeJsonLd/);
});

test("root layout reports Vercel Analytics and Speed Insights", () => {
  const layout = fs.readFileSync("app/layout.tsx", "utf8");
  const pkg = JSON.parse(fs.readFileSync("package.json", "utf8"));

  assert.match(layout, /@vercel\/analytics\/next/);
  assert.match(layout, /@vercel\/speed-insights\/next/);
  assert.match(layout, /<SpeedInsights/);
  assert.ok(pkg.dependencies["@vercel/speed-insights"]);
  assert.ok(pkg.dependencies["@vercel/analytics"]);
});

test("answer engines can read a FAQ in llms.txt", () => {
  const text = fs.readFileSync("public/llms.txt", "utf8");

  assert.match(text, /^## FAQ/m);
  assert.match(text, /Who is Jeremy Collins/);
  assert.match(text, /What is Codable/);
});

test("robots.txt allows answer-engine crawlers and hides oauth helpers", () => {
  const robots = fs.readFileSync("app/robots.ts", "utf8");

  assert.match(robots, /OAI-SearchBot/);
  assert.match(robots, /ChatGPT-User/);
  assert.match(robots, /Claude-SearchBot/);
  assert.match(robots, /PerplexityBot/);
  assert.match(robots, /\/oauth/);
  assert.match(robots, /\/mobileflow-callback/);
  assert.match(robots, /\/mobileflow-token/);
});

test("Taktung pages stay up for the App Store listing with legacy redirects", () => {
  const page = fs.readFileSync("app/taktung/page.tsx", "utf8");
  const support = fs.readFileSync("app/taktung/support/page.tsx", "utf8");
  const privacy = fs.readFileSync("app/taktung/privacy/page.tsx", "utf8");
  const sitemap = fs.readFileSync("app/sitemap.ts", "utf8");
  const redirects = fs.readFileSync("next.config.ts", "utf8");

  assert.doesNotMatch(sitemap, /-privacy-policy/);
  assert.match(page, /canonical: "\/taktung"/);
  assert.match(page, /id="support"/);
  assert.match(support, /redirect\("\/taktung#support"\)/);
  assert.match(privacy, /Taktung Privacy Policy/);
  assert.match(privacy, /taktungPrivacyJsonLd/);
  assert.match(privacy, /canonical: "\/taktung\/privacy"/);
  assert.match(redirects, /\/takt-privacy-policy/);
  assert.match(redirects, /\/taktung-privacy-policy/);
  assert.match(redirects, /destination: "\/taktung\/privacy"/);
});

test("nothing else on the site links to or lists Taktung", () => {
  for (const file of [
    "app/layout.tsx",
    "app/page.tsx",
    "app/codable/page.tsx",
    "app/tabforge/page.tsx",
    "app/paper-and-grain/page.tsx",
    "app/flight-sim/page.tsx",
    "app/sitemap.ts",
    "components/projects-section.tsx",
    "components/footer.tsx",
    "components/header.tsx",
    "components/home-navigation.tsx",
    "public/llms.txt",
    "public/llms-full.txt",
  ]) {
    assert.doesNotMatch(fs.readFileSync(file, "utf8"), /taktung/i, file);
  }
});

test("old Gatsby service worker is replaced with an unregistering stub", () => {
  const sw = fs.readFileSync("public/sw.js", "utf8");

  assert.match(sw, /unregister/);
  assert.doesNotMatch(sw, /gatsby-plugin-offline/);
  assert.doesNotMatch(sw, /workbox/);
});

test("flight sim build story is listed, credited, and complete", async () => {
  const { PAIRS, SPITFIRE, TAKEOFF, CANTERBURY_EARLY } = await import(
    "../lib/flight-sim-story.ts"
  );
  const page = fs.readFileSync("app/flight-sim/page.tsx", "utf8");

  const story = page + fs.readFileSync("lib/flight-sim-story.ts", "utf8");

  assert.match(page, /canonical: "\/flight-sim"/);
  // Build dates stay vague: a month range is fine, a day is not.
  assert.doesNotMatch(story, /(December|January|Dec|Jan)\.? \d|Christmas/);
  assert.match(page, /Crown copyright expired/);
  assert.match(page, /flightSimJsonLd/);
  assert.match(fs.readFileSync("app/sitemap.ts", "utf8"), /\/flight-sim/);
  for (const file of ["public/llms.txt", "public/llms-full.txt"]) {
    assert.match(fs.readFileSync(file, "utf8"), /jeremycollins\.net\/flight-sim/);
  }
  for (const pair of Object.values(PAIRS)) {
    for (const image of [pair.source, pair.game]) {
      assert.ok(image.alt.length > 40, `${image.src} needs alt text`);
      assert.ok(fs.existsSync(`public${image.src}`), image.src);
    }
  }
  for (const image of [SPITFIRE, TAKEOFF, CANTERBURY_EARLY]) {
    assert.ok(fs.existsSync(`public${image.src}`), image.src);
  }
});
