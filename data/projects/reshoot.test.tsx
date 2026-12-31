import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import ProjectPage, { generateMetadata } from "@/app/[slug]/page";
import { buildSoftwareApplicationLd } from "@/components/landing/structured-data";
import { getNewsMarkdown } from "@/lib/news";
import { reshoot } from "./reshoot";

const props = { params: Promise.resolve({ slug: "reshoot" }) };

describe("ReShoot landing page", () => {
  it("shows the six screens once, before the features, in structured-data order", async () => {
    const html = renderToStaticMarkup(await ProjectPage(props));
    const screens = reshoot.screenshots!;
    expect(screens).toHaveLength(6);
    const sources = [...html.matchAll(/src="(\/assets\/projects\/reshoot\/[^"]+)"/g)].map(m => m[1]);
    expect(sources).toEqual(screens.map(screen => screen.src));
    expect(html.indexOf(sources[5])).toBeLessThan(html.indexOf('id="features-heading"'));
    expect(buildSoftwareApplicationLd(reshoot).screenshot).toEqual(
      sources.map(src => `https://37.technology${src}`),
    );
    for (const { src, width, height, alt } of screens) {
      expect(alt.trim()).not.toBe("");
      const meta = await sharp(readFileSync(`public${src}`)).metadata();
      expect(meta).toMatchObject({ format: "webp", width, height });
    }
  });

  it("explains how to add a format to an existing take without the old switch", async () => {
    const html = renderToStaticMarkup(await ProjectPage(props));
    expect(html).not.toMatch(/multi-format export/i);
    expect(html).toMatch(/aspect ratios? after recording/i);
    expect(html).toMatch(/tap \+ next to the aspect ratios/i);
  });

  it("keeps the store, search and support copy consistent with crop-sized exports", async () => {
    const metadata = await generateMetadata(props);
    expect(metadata.alternates?.canonical).toBe("https://37.technology/reshoot");
    expect(reshoot.seo.title.length).toBeLessThanOrEqual(60);
    expect(reshoot.seo.description.length).toBeLessThanOrEqual(155);
    const article = await getNewsMarkdown("reshoot-launch");
    expect(article).toContain(reshoot.platforms[0].url);
    expect(article).toContain("depend on the source and the crop");
    expect(JSON.stringify(reshoot)).not.toMatch(/720p|1080p|up to 4K/i);
    expect(reshoot.platforms[0].url).toMatch(/\/id6753581365$/);
  });
});
