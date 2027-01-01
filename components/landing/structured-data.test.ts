import { describe, expect, it } from "vitest";
import { faxit } from "@/data/projects/faxit";
import { stitchIt } from "@/data/projects/stitch-it";
import { buildSoftwareApplicationLd } from "./structured-data";

describe("software application JSON-LD", () => {
  it("keeps Stitch It features and store links platform-accurate", () => {
    const data = buildSoftwareApplicationLd(stitchIt);

    expect(data.operatingSystem).toBe("iOS, iPadOS, macOS, Android");
    expect(data.featureList).toContain("Vertical and horizontal stitching");
    expect(data.featureList).toContain("Solid-color redaction tools");
    expect(data.featureList).toContain("PNG, JPG, or PDF export");
    expect(data.screenshot).toContain(
      "https://37.technology/assets/projects/stitch-it/android-horizontal-result.webp"
    );
    expect(data.screenshot).toContain(
      "https://37.technology/assets/projects/stitch-it/android-horizontal-arrange.webp"
    );
    expect(data.screenshot).toContain(
      "https://37.technology/assets/projects/stitch-it/mac-one-clean-result.webp"
    );
    expect(data.downloadUrl).toEqual([
      "https://apps.apple.com/us/app/stitch-it-long-screenshots/id554594252",
      "https://apps.apple.com/us/app/stitch-it-long-screenshots/id554594252?platform=mac",
      "https://play.google.com/store/apps/details?id=com.luckybunnyllc.stitchit",
    ]);
    expect(data.sameAs).toContain("https://www.stitchitapp.com/");
  });

  it("describes Fax It without turning optional receiving into a requirement", () => {
    const data = buildSoftwareApplicationLd(faxit);

    expect(data.operatingSystem).toBe("iOS, iPadOS, macOS, Android");
    expect(data.featureList).toContain("Send without a subscription");
    expect(data.featureList).toContain("One account across devices");
    expect(data.featureList).toContain(
      "Bring Fax It into a local automation workflow."
    );
    expect(data.screenshot).toContain(
      "https://37.technology/assets/projects/faxit/fax-without-a-machine.webp"
    );
    expect(data.screenshot).toContain(
      "https://37.technology/assets/projects/faxit/mac-automation.webp"
    );
    expect(data.downloadUrl).toEqual([
      "https://apps.apple.com/us/app/fax-it-send-receive-fax/id1458261691",
      "https://play.google.com/store/apps/details?id=technology.thirtyseven.fax",
    ]);
    expect(data.offers).toMatchObject({
      price: "0",
      priceCurrency: "USD",
    });
  });
});
