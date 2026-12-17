#!/usr/bin/env node
/**
 * Post-deploy smoke test for the portfolio.
 *
 * Usage:
 *   npm run check:deploy -- https://your-deployment.example.com
 *   DEPLOY_URL=https://your-deployment.example.com npm run check:deploy
 *   npm run check:deploy -- https://your-deployment.example.com --require-analytics
 */

import process from "node:process";

const HELP = `Usage: npm run check:deploy -- <url> [--require-analytics]

Checks a running deployment of the portfolio:
  - home page returns 200 with the expected sections
  - security headers from next.config.ts are present and X-Powered-By is hidden
  - portrait, resume and icon assets return 200 with the expected content types
  - unknown routes return the custom 404 page
  - Vercel Web Analytics script is reachable (warning by default)

Arguments:
  <url>                  Deployment URL to test. Optional if DEPLOY_URL is set.
  --require-analytics    Fail unless /_vercel/insights/script.js returns 200.
                         Use this on a Vercel deployment after enabling
                         Web Analytics in the project dashboard.
  -h, --help             Show this help.
`;

const args = process.argv.slice(2);
const flags = new Set(args.filter((arg) => arg.startsWith("--")));
const positional = args.filter((arg) => !arg.startsWith("-"));

if (args.includes("--help") || args.includes("-h")) {
  console.log(HELP);
  process.exit(0);
}

const unknownFlags = [...flags].filter((flag) => flag !== "--require-analytics");
if (unknownFlags.length > 0) {
  console.error(`Unknown option: ${unknownFlags.join(", ")}\n`);
  console.error(HELP);
  process.exit(1);
}

const rawTarget = (positional[0] ?? process.env.DEPLOY_URL ?? "").trim();
if (!rawTarget) {
  console.error("Missing deployment URL.\n");
  console.error(HELP);
  process.exit(1);
}

let root;
try {
  root = new URL(rawTarget);
} catch {
  console.error(`Invalid URL: ${rawTarget}`);
  process.exit(1);
}

if (root.protocol !== "http:" && root.protocol !== "https:") {
  console.error(`URL must use http:// or https:// — got ${rawTarget}`);
  process.exit(1);
}

root.search = "";
root.hash = "";
if (!root.pathname.endsWith("/")) root.pathname += "/";

const analyticsRequired = flags.has("--require-analytics");
const results = [];

function describeError(error) {
  if (!(error instanceof Error)) return String(error);
  const cause = error.cause;
  if (cause instanceof Error && cause.message && !error.message.includes(cause.message)) {
    return `${error.message} (${cause.message})`;
  }
  return error.message;
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function record(status, name, detail) {
  results.push({ status, name, detail });
  const tag = status === "pass" ? "PASS" : status === "warn" ? "WARN" : "FAIL";
  const line = `[${tag}] ${name}${detail ? ` — ${detail}` : ""}`;
  if (status === "fail") console.error(line);
  else console.log(line);
}

async function check(name, fn) {
  try {
    const detail = await fn();
    record("pass", name, detail);
  } catch (error) {
    record("fail", name, describeError(error));
  }
}

function targetUrl(path = "") {
  return new URL(path.replace(/^\//, ""), root).toString();
}

async function fetchPath(path = "") {
  return fetch(targetUrl(path), {
    redirect: "follow",
    headers: {
      accept: "*/*",
      "user-agent": "rap-portfolio-deploy-check/1.0",
    },
    signal: AbortSignal.timeout(15_000),
  });
}

function normalizeHeader(value) {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

const securityHeaders = [
  ["x-content-type-options", "nosniff"],
  ["x-frame-options", "DENY"],
  ["referrer-policy", "strict-origin-when-cross-origin"],
  [
    "permissions-policy",
    "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  ],
  [
    "strict-transport-security",
    "max-age=63072000; includeSubDomains; preload",
  ],
  [
    "content-security-policy",
    "base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'",
  ],
];

const assets = [
  ["rajvardhan.jpg", "image/jpeg"],
  ["Rajvardhan_Pilankar_Resume.pdf", "application/pdf"],
  ["icon.svg", "image/svg+xml"],
];

console.log(`Deploy check: ${root.href}\n`);

let homeResponse = null;

await check("Home page", async () => {
  const response = await fetchPath();
  homeResponse = response;
  const html = await response.text();

  assert(response.status === 200, `expected 200, got ${response.status}`);

  const contentType = response.headers.get("content-type") ?? "";
  assert(
    contentType.includes("text/html"),
    `expected HTML content type, got "${contentType || "none"}"`,
  );

  const markers = [
    'lang="en"',
    'id="about"',
    'id="experience"',
    'id="work"',
    'id="journey"',
    'id="contact"',
    "Rajvardhan Pilankar",
  ];
  const missing = markers.filter((marker) => !html.includes(marker));
  assert(
    missing.length === 0,
    `missing expected content: ${missing.map((marker) => JSON.stringify(marker)).join(", ")}`,
  );

  return `200 · HTML · ${markers.length} content markers found`;
});

await check("Security headers", async () => {
  assert(homeResponse, "home page request did not complete");

  const problems = [];

  for (const [name, expected] of securityHeaders) {
    const actual = homeResponse.headers.get(name);
    if (!actual) {
      problems.push(`missing ${name}`);
    } else if (normalizeHeader(actual) !== normalizeHeader(expected)) {
      problems.push(`${name} was "${actual}"`);
    }
  }

  if (homeResponse.headers.has("x-powered-by")) {
    problems.push(`x-powered-by is exposed ("${homeResponse.headers.get("x-powered-by")}")`);
  }

  assert(problems.length === 0, problems.join("; "));

  return `${securityHeaders.length} headers verified · X-Powered-By not exposed`;
});

await check("Static assets", async () => {
  for (const [path, expectedType] of assets) {
    const response = await fetchPath(path);
    const body = await response.arrayBuffer();

    assert(response.status === 200, `/${path}: expected 200, got ${response.status}`);

    const contentType = (response.headers.get("content-type") ?? "").toLowerCase();
    assert(
      contentType.startsWith(expectedType),
      `/${path}: expected ${expectedType}, got "${contentType || "none"}"`,
    );
    assert(body.byteLength > 0, `/${path}: response body was empty`);
  }

  return `${assets.length} assets returned 200 with expected content types`;
});

await check("Custom 404", async () => {
  const response = await fetchPath("deploy-check-not-found");
  const body = await response.text();

  assert(response.status === 404, `expected 404, got ${response.status}`);

  const contentType = response.headers.get("content-type") ?? "";
  assert(
    contentType.includes("text/html"),
    `expected HTML content type, got "${contentType || "none"}"`,
  );

  for (const marker of ["HTTP 404", "This route drifted off the mesh."]) {
    assert(
      body.includes(marker),
      `missing custom 404 marker ${JSON.stringify(marker)}`,
    );
  }

  return "404 · custom HTML page served";
});

{
  const response = await fetchPath("_vercel/insights/script.js");
  await response.arrayBuffer();

  if (response.status === 200) {
    record("pass", "Vercel Web Analytics", "insights script served (200)");
  } else if (analyticsRequired) {
    record(
      "fail",
      "Vercel Web Analytics",
      `insights script returned ${response.status}; enable Web Analytics in the Vercel project and redeploy`,
    );
  } else {
    record(
      "warn",
      "Vercel Web Analytics",
      `insights script returned ${response.status} (expected locally or before enabling Web Analytics; pass --require-analytics on Vercel)`,
    );
  }
}

if (root.protocol === "http:" && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(root.hostname)) {
  record(
    "warn",
    "HTTPS",
    "target uses http://; make sure the production domain redirects to https://",
  );
}

const passed = results.filter((result) => result.status === "pass").length;
const warned = results.filter((result) => result.status === "warn").length;
const failed = results.filter((result) => result.status === "fail").length;

console.log(`\n${passed} passed · ${warned} warning(s) · ${failed} failed`);

if (failed > 0) {
  console.error(`Deploy check FAILED: ${root.href}`);
  process.exit(1);
}

console.log(`Deploy check PASSED: ${root.href}`);
