import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

const statements = JSON.parse(
  readFileSync(new URL("../public/.well-known/assetlinks.json", import.meta.url), "utf8"),
);
const relation = "delegate_permission/common.handle_all_urls";

it.each([
  ["technology.thirtyseven.fax", "/faxit/invite", "E1:26:CE:9D:23:BF:D3:CD:74:FC:61:47:3B:C2:56:7C:B1:5B:BC:40:CA:D6:BC:E6:35:BA:AF:2E:58:0B:5C:06"],
  ["technology.thirtyseven.fax.staging", "/faxit/stage-invite", "AD:67:52:0F:D2:BB:F6:03:38:5B:20:8E:29:7F:90:EC:2C:DE:86:A5:4F:8D:0D:D1:65:5D:1A:5F:B4:6D:4B:19"],
])("limits %s to its own Play certificate, invitation and Dropbox paths", (pkg, path, fingerprint) => {
  const oauth = pkg.endsWith(".staging") ? "/faxit/stage-dropbox" : "/faxit/dropbox";
  const matches = statements.filter(
    (statement: { target: { package_name: string } }) => statement.target.package_name === pkg,
  );
  expect(matches).toEqual([{
    relation: [relation],
    target: {
      namespace: "android_app",
      package_name: pkg,
      sha256_cert_fingerprints: [fingerprint],
    },
    relation_extensions: {
      [relation]: { dynamic_app_link_components: [{ "/": path }, { "/": oauth }, { "/": "*", exclude: true }] },
    },
  }]);
});
