import { readFile, writeFile } from "node:fs/promises";
import { ImageResponse } from "next/og";
import React from "react";
import sharp from "sharp";
import { faxit } from "../data/projects/faxit";

// Run with npx tsx scripts/create-faxit-invite-share.tsx when the app icon changes.
async function main() {
  const icon = await sharp(`public${faxit.hero}`).png().toBuffer();
  const fonts = "public/assets/brand/fonts";
  const image = new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 72,
        background: faxit.theme.accentSoft,
        color: "#211f1a",
        fontFamily: "Fraunces",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 48 }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders embedded PNGs. */}
        <img
          width={96}
          height={96}
          alt=""
          src={`data:image/png;base64,${icon.toString("base64")}`}
        />
        {faxit.name}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 72,
          lineHeight: 1.25,
        }}
      >
        <span>A little credit.</span>
        <span>An easier fax.</span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid #bfd7ff",
          paddingTop: 24,
          color: faxit.theme.accentInk,
          fontFamily: "Inter",
          fontSize: 24,
        }}
      >
        <span>An invitation for Android, iPhone, iPad and Mac.</span>
        <span>37.technology</span>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "Inter",
          data: await readFile(`${fonts}/inter-latin-400-normal.woff`),
        },
        {
          name: "Fraunces",
          data: await readFile(`${fonts}/fraunces-latin-600-normal.woff`),
        },
      ],
    },
  );
  await writeFile(
    "public/assets/projects/faxit/invitation-share-v4.png",
    Buffer.from(await image.arrayBuffer()),
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
