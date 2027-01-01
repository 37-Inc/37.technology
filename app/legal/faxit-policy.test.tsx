import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import PrivacyPage from "./privacy/page";
import TermsPage from "./terms/page";

describe("Fax It earned-credit disclosures", () => {
  it("explains conditional SDK use, identifiable verification and shared-claim retention", () => {
    const privacy = renderToStaticMarkup(createElement(PrivacyPage));
    expect(privacy).not.toContain("not yet available in the public app");
    expect(privacy).toContain("Android, iPhone, or iPad");
    expect(privacy).toContain("Apps/FaxIt");
    expect(privacy).toContain("read-only access");
    expect(privacy).toContain("short-lived access token in memory");
    expect(privacy).toContain("Google AdMob");
    expect(privacy).toContain("Ad Privacy Choices");
    expect(privacy).toContain("pseudonymous Fax It");
    expect(privacy).toContain("not anonymous records");
    expect(privacy).toContain("account identifier from shared referral claims");
    expect(privacy).toContain("grant records needed to settle the other participant");
    expect(privacy).toContain("not a HIPAA-covered service");
  });

  it("does not turn number inventory into buyer geography or promise free receiving", () => {
    const terms = renderToStaticMarkup(createElement(TermsPage));
    expect(terms).not.toContain("subscriptions are currently offered only in the United");
    expect(terms).toContain("Purchase availability");
    expect(terms).not.toContain("not yet available in the public app");
    expect(terms).toContain("App Store or Google Play");
    expect(terms).toContain("Google Play charges the price difference");
    expect(terms).toContain("Apple refunds the unused portion");
    expect(terms).toContain("downgrade takes effect at the next renewal");
    expect(terms).toContain("Purchased credits and referral credits never expire");
    expect(terms).toContain("seven days");
    expect(terms).toContain("Android, iPhone, or iPad");
    expect(terms).toContain("Sharing an invitation alone does not earn credits");
    expect(terms).toContain("do not provide a free");
    expect(terms).toContain("Other supported destinations use two");
  });
});
