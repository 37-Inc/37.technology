import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HomeProjectCard } from "@/components/home/HomeProjectCard";
import { LandingHero } from "@/components/landing/LandingHero";
import { FinalCta } from "@/components/landing/FinalCta";
import { ProjectOptions } from "@/components/landing/ProjectOptions";
import { buildFaqLd, buildSoftwareApplicationLd } from "@/components/landing/structured-data";
import { generateMetadata } from "@/app/[slug]/page";
import { faxit } from "./faxit";

describe("Fax It launch pages", () => {
  it("shows Android on the home card and both stores at each download point", () => {
    const home = renderToStaticMarkup(<HomeProjectCard project={faxit} index={2} />);
    expect(home).toContain("Android");
    expect(home).toContain('href="/faxit"');
    for (const section of [<LandingHero key="hero" project={faxit} />, <FinalCta key="cta" project={faxit} />]) {
      const html = renderToStaticMarkup(section);
      expect(html).toContain('href="https://play.google.com/store/apps/details?id=technology.thirtyseven.fax"');
      expect(html).toContain("id1458261691");
      expect(html).not.toMatch(/internaltest|\.staging|com\.threeseven\.technology\.faxit/);
    }
    expect(faxit.resources).toContainEqual(expect.objectContaining({ url: "https://thefaxitapp.com/android/" }));
  });

  it("keeps earning eligibility and ad credit expiration visible", () => {
    const options = faxit.options!;
    const earning = options.items.find(({ title }) => title === "Earn free fax credits")!;
    expect(earning.status).toBe("available");
    expect(earning.body).toContain("eligibility");
    expect(earning.details.join(" ")).toContain("friend who signs in and claims");
    expect(earning.details.join(" ")).toContain("Android, iPhone, or iPad");
    expect(earning.details.join(" ")).not.toMatch(/\b\d+ credits?\b/i);
    const html = renderToStaticMarkup(createElement(ProjectOptions, { options }));
    expect(html).not.toContain("Upcoming");
    expect(html).toContain("New ad credits expire after 7 days");
    expect(html).toContain("Referral credits never expire");
    expect(html).toContain('href="/news/why-fax-it-keeps-pay-per-page-sending"');
    expect(html).toContain('href="/news/fax-it-comes-to-mac"');
    expect(renderToStaticMarkup(createElement(ProjectOptions, {}))).toBe("");
  });

  it("keeps free-download, paid receiving and page-cost qualifications crawlable", () => {
    const answers = faxit.faqs.map(({ answer }) => answer).join(" ");
    expect(answers).toContain("Fax It is free to download");
    expect(answers).not.toMatch(/upcoming|being tested|not publicly available/i);
    expect(answers).toContain("Install Fax It from Google Play");
    expect(answers).toContain("Payments & subscriptions");
    expect(answers).toContain("same sign-in method");
    expect(answers).toContain("7 days");
    expect(answers).toContain("Apps/FaxIt");
    expect(answers).toContain("Receiving requires a paid number subscription");
    expect(answers).toContain("two credits per page");
    expect(answers).toContain("Cover pages count");
    expect(answers).toContain("Your friend must sign in and claim");
    expect(answers).toContain("pending credits");

    const ld = buildSoftwareApplicationLd(faxit);
    expect(ld.operatingSystem).toContain("Android");
    expect(ld.offers).toMatchObject({ price: "0", description: expect.stringContaining("Free download") });
    expect(buildFaqLd(faxit.faqs).mainEntity).toHaveLength(faxit.faqs.length);
    expect(JSON.stringify(ld)).not.toMatch(/aggregateRating|"review"/);
  });

  it("keeps concise truthful metadata, canonical and approved-current media", async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ slug: "faxit" }) });
    expect(faxit.seo.title.length).toBeLessThanOrEqual(60);
    expect(faxit.seo.description.length).toBeLessThanOrEqual(155);
    expect(metadata.alternates?.canonical).toBe("https://37.technology/faxit");
    expect(faxit.seo.description).toContain("paid credits");
    expect(faxit.seo.title).toContain("Android");
    expect(faxit.seo.description).toContain("Android");
    expect(faxit.screenshots!.some(({ alt }) => alt.includes("Android"))).toBe(true);
    for (const media of [faxit.heroMedia!, ...faxit.screenshots!, faxit.spotlight!.media]) {
      expect(existsSync(path.join(process.cwd(), "public", media.src))).toBe(true);
      expect(media.height).toBeLessThanOrEqual(960);
      expect(media.src).not.toMatch(/earned|referral|adaptive/);
      expect(media.src).not.toContain("screenshot-4.webp"); // Superseded US prices and expiration terms.
    }
  });

  it("retains the authorized seller and keeps the launch draft out of publication", () => {
    const sellerLines = readFileSync("public/app-ads.txt", "utf8").trim().split("\n");
    expect(sellerLines).toContain("google.com, pub-5720757874390436, DIRECT, f08c47fec0942fa0");
    const news = JSON.parse(readFileSync("data/news.json", "utf8")) as { slug: string }[];
    expect(news.some(({ slug }) => slug === "fax-it-earned-credits")).toBe(false);
    expect(readFileSync("docs/drafts/fax-it-earned-credits.md", "utf8")).toContain("Status: draft, not scheduled");
  });
});
