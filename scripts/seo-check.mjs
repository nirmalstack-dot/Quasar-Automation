import fs from "node:fs";
import path from "node:path";

const SERVER_APP_DIR = path.join(process.cwd(), ".next", "server", "app");

const ROUTES = [
  { route: "/", file: "index.html" },
  { route: "/about", file: "about.html" },
  { route: "/services", file: "services.html" },
  { route: "/machinery", file: "machinery.html" },
  { route: "/quality", file: "quality.html" },
  { route: "/team", file: "team.html" },
  { route: "/contact", file: "contact.html" },
];

function extractTag(html, regex) {
  const match = html.match(regex);
  return match ? match[1].trim() : null;
}

function runChecks() {
  if (!fs.existsSync(SERVER_APP_DIR)) {
    console.error("Build output not found. Run `npm run build` first.");
    process.exit(1);
  }

  const titles = new Map();
  const descriptions = new Map();
  let failures = 0;

  console.log("Running Automated Technical SEO Checks...\n");

  for (const { route, file } of ROUTES) {
    const filePath = path.join(SERVER_APP_DIR, file);
    if (!fs.existsSync(filePath)) {
      console.error(`[FAIL] ${route}: Missing HTML build output (${file})`);
      failures++;
      continue;
    }

    const html = fs.readFileSync(filePath, "utf-8");

    const title = extractTag(html, /<title>([^<]+)<\/title>/i);
    const description = extractTag(
      html,
      /<meta\s+name="description"\s+content="([^"]+)"/i
    );
    const canonical = extractTag(
      html,
      /<link\s+rel="canonical"\s+href="([^"]+)"/i
    );
    const ogTitle = extractTag(
      html,
      /<meta\s+property="og:title"\s+content="([^"]+)"/i
    );
    const ogDesc = extractTag(
      html,
      /<meta\s+property="og:description"\s+content="([^"]+)"/i
    );
    const ogImage = extractTag(
      html,
      /<meta\s+property="og:image"\s+content="([^"]+)"/i
    );

    const h1Matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) || [];
    const jsonLdMatches =
      html.match(/<script\s+type="application\/ld\+json"[^>]*>/gi) || [];

    const imgTags = html.match(/<img\b[^>]*>/gi) || [];
    const missingAlt = imgTags.filter((tag) => !/\balt="/i.test(tag));

    const routeErrors = [];

    if (!title) routeErrors.push("Missing <title>");
    else if (titles.has(title)) {
      routeErrors.push(`Duplicate title with ${titles.get(title)}`);
    } else titles.set(title, route);

    if (!description) routeErrors.push("Missing meta description");
    else if (descriptions.has(description)) {
      routeErrors.push(`Duplicate description with ${descriptions.get(description)}`);
    } else descriptions.set(description, route);

    if (!canonical) routeErrors.push("Missing canonical link");
    else if (canonical.includes("localhost")) {
      routeErrors.push(`Canonical uses localhost: ${canonical}`);
    }

    if (!ogTitle || !ogDesc || !ogImage) {
      routeErrors.push("Missing Open Graph metadata (og:title/description/image)");
    }

    if (h1Matches.length !== 1) {
      routeErrors.push(`Expected exactly 1 <h1>, found ${h1Matches.length}`);
    }

    if (jsonLdMatches.length === 0) {
      routeErrors.push("Missing JSON-LD structured data");
    }

    if (missingAlt.length > 0) {
      routeErrors.push(`${missingAlt.length} <img> tag(s) missing alt attribute`);
    }

    if (routeErrors.length > 0) {
      failures += routeErrors.length;
      console.error(`[FAIL] ${route}:`);
      for (const err of routeErrors) {
        console.error(`  - ${err}`);
      }
    } else {
      console.log(
        `[PASS] ${route} | title="${title}" | h1=1 | jsonLd=${jsonLdMatches.length} | imgs=${imgTags.length} | canonical=${canonical}`
      );
    }
  }

  // Verify sitemap.xml and robots.txt build artifacts exist
  const sitemapBodyPath = path.join(SERVER_APP_DIR, "sitemap.xml.body");
  const robotsBodyPath = path.join(SERVER_APP_DIR, "robots.txt.body");

  if (fs.existsSync(sitemapBodyPath)) {
    const sitemapXml = fs.readFileSync(sitemapBodyPath, "utf-8");
    const missingFromSitemap = ROUTES.filter(
      (r) => !sitemapXml.includes(r.route === "/" ? "</loc>" : `${r.route}</loc>`)
    );
    if (missingFromSitemap.length > 0) {
      failures++;
      console.error(
        `[FAIL] sitemap.xml missing routes: ${missingFromSitemap.map((m) => m.route).join(", ")}`
      );
    } else if (sitemapXml.includes("localhost") || sitemapXml.includes("/api/")) {
      failures++;
      console.error("[FAIL] sitemap.xml contains localhost or /api/ URLs");
    } else {
      console.log("[PASS] sitemap.xml contains all 7 canonical public routes");
    }
  } else {
    failures++;
    console.error("[FAIL] sitemap.xml.body not generated in build output");
  }

  if (fs.existsSync(robotsBodyPath)) {
    const robotsTxt = fs.readFileSync(robotsBodyPath, "utf-8");
    if (!robotsTxt.includes("Disallow: /api/") || !robotsTxt.includes("Sitemap:")) {
      failures++;
      console.error("[FAIL] robots.txt missing Disallow: /api/ or Sitemap directive");
    } else {
      console.log("[PASS] robots.txt allows public pages, blocks /api/, and links sitemap.xml");
    }
  } else {
    failures++;
    console.error("[FAIL] robots.txt.body not generated in build output");
  }

  console.log("");
  if (failures > 0) {
    console.error(`SEO Check completed with ${failures} issue(s).`);
    process.exit(1);
  }
  console.log("All automated Technical SEO checks passed!");
}

runChecks();
