import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import PrivacyPage from "./privacy/page";

const privacy = renderToStaticMarkup(createElement(PrivacyPage));
const website = privacy.slice(
  privacy.indexOf("<h3>The Fax It website</h3>"),
  privacy.indexOf("<h3>Outbound fax data</h3>"),
);

describe("Fax It website analytics disclosures", () => {
  it("distinguishes script loading, consent storage, and analytics collection", () => {
    expect(website).toContain("PostHog and Google Analytics 4");
    expect(website).toContain("App Store and Google Play listings");
    expect(website).toContain("wait until you accept or decline");
    expect(website).toContain("script may load before");
    expect(website).toContain("local storage, including when you decline");
    expect(website).not.toContain("Neither runs");
  });

  it("explains that declining cookies still allows cookieless measurement", () => {
    expect(website).toContain("Google Analytics is not loaded");
    expect(website).toContain("further collection is disabled");
    expect(website).toContain("PostHog still measures page views and interactions");
    expect(website).toContain("not a complete opt-out of analytics");
    expect(website).toContain("Cookie settings");
    expect(website).not.toContain("anonymous page views");
  });

  it("describes URL minimization and disabled replay and advertising features", () => {
    expect(website).toContain("removes fragments and query parameters");
    expect(website).toContain("except for utm campaign tags");
    expect(website).toContain("PostHog session recording is disabled");
    expect(website).toContain("ad personalization, and Google signals are disabled");
  });

  it("keeps company-site practices separate and updates both provider entries", () => {
    const company = privacy.slice(
      privacy.indexOf("<h2>The Website</h2>"),
      privacy.indexOf("<h2>Our Apps"),
    );
    expect(company).toContain("automatic interaction capture are disabled");
    expect(company).toContain("kept only in memory");
    expect(company).toContain("Do Not Track");
    expect(company).not.toContain("thefaxitapp.com");
    const providers = privacy.slice(privacy.indexOf("<h2>Service Providers</h2>"));
    expect(providers.match(/thefaxitapp\.com/g)).toHaveLength(2);
    expect(privacy).toContain("Revised January 1, 2027. Effective upon publication.");
  });
});
