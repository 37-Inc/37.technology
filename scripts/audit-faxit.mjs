import assert from "node:assert/strict";
import { createHash } from "node:crypto";

const base = process.argv[2];
assert(base, "Usage: node scripts/audit-faxit.mjs BASE_URL");
const origin = new URL(base).origin;
const canonical = "https://37.technology/faxit";
const observations = [];

async function get(path, userAgent = "FaxItWebsiteAudit/1.0", method = "GET") {
  const response = await fetch(origin + path, {
    headers: { "User-Agent": userAgent },
    method,
    signal: AbortSignal.timeout(20_000),
  });
  assert.equal(response.status, 200, `${method} ${path} (${userAgent})`);
  observations.push({ path, userAgent, method, status: response.status });
  return response;
}

const play = "https://play.google.com/store/apps/details?id=technology.thirtyseven.fax";
const apple = "https://apps.apple.com/us/app/fax-it-send-receive-fax/id1458261691";
const withoutScripts = (html) => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
const page = await get("/faxit");
const html = await page.text();
const visible = withoutScripts(html);
const text = visible.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
const title = visible.match(/<title>([^<]*)<\/title>/)?.[1];
const description = visible.match(/<meta name="description" content="([^"]*)"/)?.[1];
assert(title && title.length <= 60, "Concise product title");
assert(description && description.length <= 155, "Concise product description");
assert.match(description, /paid credits/, "Free download must not imply free sending");
assert.equal((visible.match(/<h1\b/g) ?? []).length, 1, "One main heading");
assert.match(visible, /<link rel="canonical" href="https:\/\/37\.technology\/faxit"/);
assert.match(text, /Ways to fax/);
assert.match(title, /Android/);
assert.match(description, /Android/);
assert.doesNotMatch(text, /Upcoming|not publicly available|being tested/i);
assert.match(text, /New ad credits expire after 7 days/);
assert.match(text, /Referral credits never expire/);
assert.match(text, /Mac supports invitations only/);
for (const store of [apple, play]) {
  assert.equal(visible.split('href="' + store + '"').length - 1, 2, store);
}
assert.match(text, /friend who signs in and claims/);
assert.match(text, /Receiving requires a paid number subscription/);
assert.match(text, /two credits per page/);
assert.match(text, /A cover page counts as a page/);
assert.match(visible, /href="\/news\/why-fax-it-keeps-pay-per-page-sending"/);

const schema = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .map((match) => JSON.parse(match[1]));
const software = schema.find((data) => data["@type"] === "SoftwareApplication");
assert(software, "SoftwareApplication schema");
assert.equal(software.url, canonical);
assert.equal(software.operatingSystem, "iOS, iPadOS, macOS, Android");
assert.equal(software.offers.price, "0");
assert.match(software.offers.description, /Free download.*Receiving requires a paid plan/);
assert.deepEqual(software.downloadUrl, [apple, play]);
assert.equal(software.aggregateRating, undefined, "No invented rating");
const faq = schema.find((data) => data["@type"] === "FAQPage");
const freeAnswer = faq?.mainEntity.find((question) => question.name === "Can I send a fax for free with Fax It?");
assert.match(freeAnswer?.acceptedAnswer.text ?? "", /earned credits/);
assert(faq.mainEntity.some(({ acceptedAnswer }) => acceptedAnswer.text.includes("Install Fax It from Google Play")));
assert(faq.mainEntity.some(({ acceptedAnswer }) => acceptedAnswer.text.includes("Payments & subscriptions")));

const robots = await (await get("/robots.txt")).text();
const sitemap = await (await get("/sitemap.xml")).text();
assert.match(sitemap, /<loc>https:\/\/37\.technology\/faxit<\/loc>/);
assert.doesNotMatch(sitemap, /\/faxit\/(?:stage-)?invite|fax-it-earned-credits/);
assert.match(await (await get("/app-ads.txt")).text(), /google\.com, pub-5720757874390436, DIRECT, f08c47fec0942fa0/);

if (origin === "https://37.technology") {
  assert.doesNotMatch(page.headers.get("x-robots-tag") ?? "", /noindex/i);
  assert.doesNotMatch(visible, /<meta name="robots" content="[^"]*noindex/i);
  assert.match(robots, /User-Agent: \*\s+Allow: \//i);
  for (const trainingBot of ["GPTBot", "ClaudeBot", "Applebot-Extended"]) {
    assert(robots.includes(`User-Agent: ${trainingBot}\nDisallow: /`), `${trainingBot} opt-out retained`);
  }
  for (const userAgent of ["Googlebot", "Bingbot", "OAI-SearchBot", "PerplexityBot", "Claude-SearchBot"]) {
    const response = await get("/faxit", userAgent);
    assert.doesNotMatch(response.headers.get("x-robots-tag") ?? "", /noindex/i);
    assert(withoutScripts(await response.text()).includes(play));
  }
}

for (const url of software.screenshot) {
  const asset = await get(new URL(url).pathname, "FaxItWebsiteAudit/1.0", "HEAD");
  assert.match(asset.headers.get("content-type") ?? "", /^image\//);
}
for (const path of ["/legal/privacy", "/legal/terms"]) {
  const policy = withoutScripts(await (await get(path)).text()).replace(/\s+/g, " ");
  assert.match(policy, /Effective upon publication/);
  assert.match(policy, /Android, iPhone, or iPad/);
  assert.match(policy, /Google Play/);
  assert.doesNotMatch(policy, /not yet available in the public app/);
  if (path === "/legal/privacy") assert.match(policy, /Apps\/FaxIt/);
  else assert.match(policy, /seven days/);
}
const home = withoutScripts(await (await get("/")).text());
assert.match(home, /href="\/faxit"[^>]*>(?:(?!<\/a>)[\s\S])*Android/, "Android on the portfolio card");
for (const route of ["invite", "stage-invite"]) {
  const invitation = withoutScripts(await (await get("/faxit/" + route)).text());
  assert.match(invitation, /name="robots" content="[^"]*noindex/);
  assert.match(invitation, /Google or Apple/);
  if (route === "invite") {
    for (const store of [apple, play]) assert(invitation.includes('href="' + store + '" rel="noreferrer"'));
  } else {
    assert.doesNotMatch(invitation, /apps\.apple\.com|play\.google\.com/);
  }
}
const heldDraft = await fetch(`${origin}/news/fax-it-earned-credits`);
assert.equal(heldDraft.status, 404, "Held draft must not be published");

console.log(JSON.stringify({
  checkedAt: new Date().toISOString(), origin, canonical, title, description,
  pageSha256: createHash("sha256").update(html).digest("hex"),
  observations,
  caveat: "Crawler checks send identifying User-Agent strings from this audit host, not verified crawler IPs. HTTP accessibility and robots permission do not prove indexing, citation, or ranking.",
}, null, 2));
