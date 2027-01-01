import type { Project } from "./types";

export const faxit: Project = {
  slug: "faxit",
  name: "Fax It",
  category: "Fax app for Android, iPhone, iPad, and Mac",
  oneLiner: "Send a fax. Pay by the page.",
  description:
    "Scan a form or attach a PDF, check the cost, and track delivery. Send with credits or choose a plan with a US or Canadian fax number for replies.",
  problem: {
    heading: "An occasional fax should not become another subscription.",
    body: "You have a form, application, or signed document that still has to reach a fax number. You need a clear way to send it, confirm delivery, and move on. You may only need to fax once.",
  },
  solution: {
    heading: "Pay by the page. Add a number only when you need one.",
    body: "Buy page credits for sending and keep any unused balance for later. If you need replies or ongoing inbound faxing, an optional Fax It Number plan adds a dedicated US or Canadian number and an inbox.",
  },
  options: {
    heading: "Ways to fax",
    intro: "Buy or earn credits for an occasional fax, or get a number with an ad-free plan.",
    items: [
      {
        title: "Pay as you go",
        status: "available",
        body: "Buy credits in the app for the fax you need to send. No sending subscription required.",
        details: [
          "Purchased credits never expire.",
          "Use your balance on Android, iPhone, iPad, and Mac.",
        ],
      },
      {
        title: "Earn free fax credits",
        status: "available",
        body: "Check the app for available offers, eligibility, and pending rewards.",
        details: [
          "Watch an eligible ad on Android, iPhone, or iPad when one is available. New ad credits expire after 7 days.",
          "Invite a friend who signs in and claims your invitation. Referral credits never expire.",
        ],
      },
      {
        title: "Ad-free number plans",
        status: "available",
        body: "Choose an optional monthly plan for a dedicated US or Canadian fax number and an inbox.",
        details: [
          "Choose a monthly allowance or an unlimited plan, as shown in the app.",
          "Receiving requires an active number subscription.",
        ],
      },
    ],
    note: "One credit sends one page to a US or Canadian destination. Other supported destinations use two credits per page. A cover page counts as a page. See the app for current prices and plan terms.",
    links: [
      { label: "Why we keep pay-per-page sending", href: "/news/why-fax-it-keeps-pay-per-page-sending" },
      { label: "Meet Fax It for Mac", href: "/news/fax-it-comes-to-mac" },
    ],
  },
  features: [
    {
      title: "Send without a subscription",
      body: "Use pay-per-page credits for occasional sending. Buy the pages you need and keep unused credits for your next fax.",
    },
    {
      title: "Scan, import, and add a cover page",
      body: "Scan paper on a supported Android phone, iPhone, or iPad. You can also import PDFs and images, arrange the pages, and review the fax before sending.",
    },
    {
      title: "Know when it arrived",
      body: "Follow delivery status in the app. When delivery is confirmed, open a receipt you can share or keep with your records.",
    },
    {
      title: "Receive with your own number",
      body: "Optional monthly plans add a dedicated US or Canadian fax number and an inbox for received documents.",
    },
    {
      title: "One account across devices",
      body: "Sign in to the same Fax It account on Android, iPhone, iPad, or Mac to see your credit balance, fax number, and history.",
    },
    {
      title: "Native Mac workflow",
      body: "Drag in documents, build a multi-document fax, check the page count, and send without moving the work to your phone.",
    },
  ],
  useCases: [
    {
      title: "A signed form on the go",
      body: "On Android, tap Add Document to scan a form or choose a file. Check the page count and cost before you send, then open Sent to follow delivery.",
    },
    {
      title: "A fax number for replies",
      body: "Choose a dedicated US or Canadian number when an office, client, or service needs to fax documents back to you.",
    },
    {
      title: "Paperwork already on your Mac",
      body: "Drag in PDFs or images, combine documents, add a cover page, and send from the native Mac app.",
    },
    {
      title: "A local automation workflow",
      body: "On Mac, opt in to the localhost MCP server to connect compatible tools to the signed-in Fax It app.",
    },
  ],
  comparison: {
    heading: "Choose the fax setup that matches the job",
    rows: [
      {
        alternative: "Finding a fax machine or print shop",
        drawback:
          "It means traveling, waiting, and handing an important document to another service.",
        advantage:
          "Scan or import the document, review the pages, and send from Android, iPhone, iPad, or Mac.",
      },
      {
        alternative: "A one-size subscription",
        drawback:
          "One billing model rarely fits both a single outgoing fax and someone who needs a permanent number.",
        advantage:
          "Use purchased credits for sending or choose a number plan when you need to receive.",
      },
      {
        alternative: "Emailing the document instead",
        drawback:
          "Many medical offices, courts, agencies, and businesses still require a real fax transmission.",
        advantage:
          "Send to a fax number, follow delivery status, and receive replies in the app when you have a Fax It Number.",
      },
    ],
  },
  faqs: [
    {
      question: "How do I send a fax from Android?",
      answer:
        "Install Fax It from Google Play. Enter the recipient’s fax number and tap Add Document to scan on a supported phone, choose a photo, or attach a PDF. Review the pages and estimated cost before sending. You can check delivery in Sent.",
    },
    {
      question: "Can I send a fax for free with Fax It?",
      answer:
        "Fax It is free to download. You can send using earned credits, purchased credits, or your plan’s included usage. Receiving requires a paid number subscription and an active fax number.",
    },
    {
      question: "How can I earn fax credits?",
      answer:
        "You can invite a friend from any supported device. Your friend must sign in and claim your invitation. You can also watch an eligible ad on Android, iPhone, or iPad when one is available. Mac supports invitations only. The app shows eligibility, reward amounts, and pending credits. You can use credits once they appear in your balance.",
    },
    {
      question: "How many credits does a fax use?",
      answer:
        "Sending to a US or Canadian destination uses one credit per page. Other supported international destinations use two credits per page. Cover pages count. Purchased and earned credits have the same sending value.",
    },
    {
      question: "Do I need a subscription to send a fax?",
      answer:
        "No. You can send using credits. A monthly plan includes sending and lets you choose an available US or Canadian fax number for receiving.",
    },
    {
      question: "Do unused Fax It credits expire?",
      answer:
        "Purchased credits and referral credits never expire. New credits from ads expire 7 days after they reach your balance. Earlier credits keep their original terms.",
    },
    {
      question: "Can Fax It receive faxes?",
      answer:
        "Yes. With a monthly plan, choose an available US or Canadian fax number to start receiving. Incoming faxes appear in the app's Inbox as documents you can open, save, or share.",
    },
    {
      question: "Can I use the same Fax It account on Android and Apple devices?",
      answer:
        "Yes. Use the same sign-in method and account on Android, iPhone, iPad, or Mac. Your balance, number, and fax history belong to that Fax It account.",
    },
    {
      question: "How do I manage a subscription I bought on Android?",
      answer:
        "Open Google Play with the Google Account you used to subscribe. Under Payments & subscriptions, open Subscriptions and select Fax It. If you subscribed through Apple, use your Apple Account’s subscription settings, even if you now use Android.",
    },
    {
      question: "How do I attach a PDF from Dropbox on Android?",
      answer:
        "Put the PDF in Apps/FaxIt in Dropbox. In Fax It, tap Add Document, choose Dropbox, and connect your account. Pick the PDF to preview it before attaching it. Fax It can read only its own app folder.",
    },
    {
      question: "How do I know whether my fax was delivered?",
      answer:
        "Fax It shows the delivery status in your fax history. A confirmed delivery includes a receipt you can open and share.",
    },
    {
      question: "What is Fax It automation on Mac?",
      answer:
        "Fax It for Mac includes an optional localhost MCP server for compatible automation tools. It is off until you enable it, runs while Fax It is open, and uses the signed-in app account for supported account, history, document, and sending actions.",
    },
  ],
  keywords: [
    "fax app for Android",
    "send a fax from Android",
    "fax app for iPhone",
    "fax app for Mac",
    "send a fax from iPhone",
    "send a fax from Mac",
    "receive fax on iPhone",
    "pay per page fax app",
    "fax app no subscription for sending",
    "scan and fax app",
    "fax delivery receipt",
    "dedicated fax number app",
  ],
  seo: {
    title: "Fax It for Android, iPhone, iPad and Mac",
    description:
      "Send a fax from Android, iPhone, iPad, or Mac with earned or paid credits. Choose a monthly plan to receive faxes at a US or Canadian number.",
  },
  applicationCategory: "BusinessApplication",
  theme: {
    accent: "#246fe5",
    accentSoft: "#eef5ff",
    accentInk: "#174b9f",
  },
  tags: ["Android", "iOS", "iPadOS", "macOS", "Business", "Productivity"],
  hero: "/assets/projects/faxit-icon.webp",
  heroMedia: {
    src: "/assets/projects/faxit/fax-without-a-machine.webp",
    width: 1024,
    height: 500,
    alt: "Fax without a fax machine. A signed document with a check mark.",
  },
  proofPoints: [
    {
      title: "No sending subscription",
      body: "Pay only for the pages you send.",
    },
    {
      title: "Buy credits as needed",
      body: "Purchased credits never expire.",
    },
    {
      title: "One account",
      body: "Access your faxes on Android, iPhone, iPad, and Mac.",
    },
  ],
  screenshots: [
    {
      src: "/assets/projects/faxit/android-compose.webp",
      width: 540,
      height: 960,
      alt: "Fax It for Android with a fax number, three pages, and an estimated cost of three credits",
    },
    {
      src: "/assets/projects/faxit/screenshot-1.webp",
      width: 442,
      height: 960,
      alt: "Reviewing a three-page fax and its cost on iPhone",
    },
    {
      src: "/assets/projects/faxit/android-attach.webp",
      width: 540,
      height: 960,
      alt: "The Android Add Document menu with scanning, files, photos, and Dropbox",
    },
    {
      src: "/assets/projects/faxit/screenshot-3.webp",
      width: 442,
      height: 960,
      alt: "Choosing a dedicated US or Canadian fax number on iPhone",
    },
    {
      src: "/assets/projects/faxit/android-review.webp",
      width: 540,
      height: 960,
      alt: "Reviewing the recipient, page count, and estimated cost on Android",
    },
    {
      src: "/assets/projects/faxit/screenshot-2.webp",
      width: 442,
      height: 960,
      alt: "Delivery details on iPhone with a shareable receipt",
    },
  ],
  spotlight: {
    eyebrow: "Optional on Mac",
    heading: "Bring Fax It into a local automation workflow.",
    body: "Fax It for Mac includes an opt-in localhost MCP server for compatible tools. It keeps supported account, history, document, and sending actions connected to the native app you are already signed in to.",
    points: [
      "Off until you enable it in Fax It for Mac",
      "Runs on localhost while the app is open",
      "Works with the same Fax It account and history",
    ],
    media: {
      src: "/assets/projects/faxit/mac-automation.webp",
      width: 960,
      height: 600,
      alt: "Fax It for Mac settings with the optional local MCP server enabled",
    },
  },
  platforms: [
    {
      label: "App Store",
      url: "https://apps.apple.com/us/app/fax-it-send-receive-fax/id1458261691",
      kind: "app-store",
      primary: true,
    },
    {
      label: "Google Play",
      url: "https://play.google.com/store/apps/details?id=technology.thirtyseven.fax",
      kind: "google-play",
      primary: true,
    },
  ],
  resources: [
    { label: "Fax from Android", url: "https://thefaxitapp.com/android/" },
    { label: "Fax from Mac", url: "https://thefaxitapp.com/mac/" },
    { label: "Compare credits and plans", url: "https://thefaxitapp.com/guides/prepaid-credits-vs-fax-number/" },
    { label: "Delete your account", url: "https://thefaxitapp.com/delete-account/" },
  ],
  offer: {
    price: "0",
    description:
      "Free download. Sending uses credits or plan allowances. Receiving requires a paid plan and an active number.",
  },
  operatingSystem: "iOS, iPadOS, macOS, Android",
  cta: {
    heading: "Send the fax. Keep the rest simple.",
    body: "Download Fax It for Android, iPhone, iPad, and Mac. Pay by the page for sending, or add a number when you need to receive.",
  },
};
