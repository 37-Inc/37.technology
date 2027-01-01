# Fax It on Google Play

The launch version uses the [production listing](https://play.google.com/store/apps/details?id=technology.thirtyseven.fax)
on the product page and the public invitation page. There is no launch flag.
Merging to `main` can publish the site. First verify installation outside
the test tracks, then publish [the Fax It marketing site](https://github.com/37-Inc/fax-it/pull/462)
and verify [the Android guide](https://thefaxitapp.com/android/). The corporate
product page links to that guide.

## Product and invitation checks

The portfolio card, both download areas, screenshots and structured data
read [the same project record](../../data/projects/faxit.ts). The header
art and the three Android screenshots are WebP exports of the US Play
feature graphic and panels 1, 2 and 5. The old credit checkout image shows
superseded prices and predates expiration of new ad credits. Keep it out of the gallery.
The [draft article](../drafts/fax-it-earned-credits.md) remains unpublished.

Production renders both store links outside the interactive invitation panel.
Use a synthetic eight-character code to check the browser fallback. The code
and optional offer go to the matching app only when the user chooses to open it.
Check copy, reopen after installation and manual entry in Account. Stage uses
`faxit://stage-invite` and has no store buttons. Neither page should appear
in the sitemap. When updating the [share card](../../scripts/create-faxit-invite-share.tsx),
bump the filename in the generator, metadata and tests and regenerate it
with `npx tsx scripts/create-faxit-invite-share.tsx`.

## Policy review

The January 1, 2027 revisions take effect upon publication. The terms and
privacy pages are shared across products. Review the Fax It sections before
merging and confirm actual offers and ad availability on the release builds.

- Check the [destination and plan rules](https://github.com/37-Inc/fax-it-server/blob/master/docs/GLOBAL_SUBSCRIPTIONS.md),
  [reward expiration](https://github.com/37-Inc/fax-it-server/blob/master/docs/REWARDED_CREDIT_POLICY.md)
  and [invitation eligibility](https://github.com/37-Inc/fax-it-server/blob/master/docs/REFERRALS.md).
- The [Android client](https://github.com/37-Inc/fax-it/tree/master/android)
  uses Google Play’s prorated price upgrade and deferred downgrade.
  Review [Play subscription replacements](https://developer.android.com/google/play/billing/subscriptions)
  and [Apple changes between subscription levels](https://developer.apple.com/app-store/subscriptions/)
  when changing the plans.
- Keep the privacy disclosures aligned with the two sites’ distinct analytics
  settings, [ad consent](https://developers.google.com/admob/android/privacy),
  [Android ad data](https://developers.google.com/admob/android/privacy/play-data-disclosure)
  and optional [Dropbox app folder access](https://developers.dropbox.com/oauth-guide).

## Verification

With Node 24 run the [repository checks](../../README.md) and build the
Cloudflare export. Run `node scripts/audit-faxit.mjs BASE_URL` and
`node scripts/smoke-cloudflare.mjs BASE_URL preview` against a preview.
After publication use the production origin and `production` mode.
The static checks cannot establish Play availability or complete an app claim.

[Desktop](desktop.webp) · [Phone](product.webp) · [FAQ](faq.webp) · [Synthetic invitation](invitation.webp)
