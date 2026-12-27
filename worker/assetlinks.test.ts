import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

const statements = JSON.parse(
  readFileSync(new URL("../public/.well-known/assetlinks.json", import.meta.url), "utf8"),
);
const relation = "delegate_permission/common.handle_all_urls";

it.each([
  ["com.threeseven.technology.faxit", "/faxit/invite", "D1:6C:96:EA:4E:72:A7:6D:4C:03:AF:4C:BE:47:6A:BA:23:24:83:F6:11:76:61:07:6B:E0:60:18:5E:CC:D3:B7"],
  ["com.threeseven.technology.faxit.staging", "/faxit/stage-invite", "F0:CE:BF:78:6E:75:DF:8A:CB:7E:0B:A3:09:D6:8D:D0:8E:8F:3C:74:C3:3E:6C:2F:ED:4D:1B:C0:ED:9E:75:F9"],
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
