// Runtime check: load every route under the real CSP and fail on any
// Trusted Types / CSP violation, or if a route loses its JSON-LD.
// Run with the preview server up:  node scripts/check-csp.mjs [baseUrl]
import { launch } from "chrome-launcher";
import puppeteer from "puppeteer-core";

const base = process.argv[2] || "http://localhost:4188";

// index.html ships 3 static JSON-LD blocks; expected = 3 + <SEOHead jsonLd> + <SEOBreadcrumb>
const routes = {
  "/": 3,
  "/about": 3,
  "/experience": 4,
  "/skills": 5,
  "/projects": 4,
  "/tools": 5,
  "/education": 5,
  "/contact": 5,
  "/resume": 3,
  "/nope-404": 3,
};

const chrome = await launch({
  chromePath: process.env.CHROME_PATH, // any Chromium (Edge works) if Chrome isn't installed
  chromeFlags: ["--headless=new", "--no-sandbox"],
});
const browser = await puppeteer.connect({
  browserURL: `http://localhost:${chrome.port}`,
  defaultViewport: { width: 1200, height: 800 },
});

const problems = [];
try {
  for (const [route, want] of Object.entries(routes)) {
    const before = problems.length;
    const page = await browser.newPage();
    const seen = new Set();
    const note = (s) => {
      // base64-inlined fonts make these messages enormous; key on the useful prefix
      const line = `${route}  ${s.slice(0, 160).replace(/\s+/g, " ")}`;
      if (!seen.has(line)) {
        seen.add(line);
        problems.push(line);
      }
    };
    page.on("console", (m) => m.type() === "error" && note(`console: ${m.text()}`));
    page.on("pageerror", (e) => note(`pageerror: ${e.message}`));
    await page.evaluateOnNewDocument(() => {
      document.addEventListener("securitypolicyviolation", (e) =>
        console.error(`CSP ${e.effectiveDirective} blocked ${e.blockedURI} :: ${e.sourceFile}:${e.lineNumber}`)
      );
    });

    await page.goto(base + route, { waitUntil: "networkidle0", timeout: 30000 });

    const ld = await page.$$eval('script[type="application/ld+json"]', (els) => els.map((e) => e.textContent));
    if (ld.length !== want) note(`${ld.length} JSON-LD block(s), expected ${want}`);
    ld.forEach((text, i) => {
      try {
        JSON.parse(text);
      } catch {
        note(`JSON-LD #${i} is not valid JSON`);
      }
    });

    console.log(`${problems.length > before ? "FAIL" : "ok  "}  ${route.padEnd(12)} ${ld.length} JSON-LD`);
    await page.close();
  }
} finally {
  await browser.disconnect();
  try {
    await chrome.kill(); // temp-dir cleanup throws EPERM on Windows; don't mask results
  } catch {
    /* ignore */
  }
}

if (problems.length) {
  console.error("\nFAIL\n" + problems.join("\n"));
  process.exit(1);
}
console.log("\nPASS - no CSP/Trusted Types violations, JSON-LD intact on every route");
