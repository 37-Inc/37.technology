import type { Project } from "./types";

export const reshoot: Project = {
  slug: "reshoot",
  name: "ReShoot",
  category: "Free video editor for iPhone and iPad",
  oneLiner: "One take. Six ways to frame it.",
  description:
    "Turn a landscape video into a vertical clip and a square post in one take. Tilt your phone or drag the frame to follow the action.",
  problem: {
    heading: "The singer walks out of the crop.",
    body: "You filmed the whole stage. Now you want a vertical clip for Reels, Shorts or TikTok, but the singer keeps moving past the edge of the frame.",
  },
  solution: {
    heading: "Follow the singer as the video plays.",
    body: "Choose a vertical frame and a square one. Tap Record and pan across the stage. The guides show where the singer fits in both shots.",
  },
  features: [
    {
      title: "Start in Photos or Files",
      body: "Pick a video or photo in ReShoot, or select one in Photos and choose ReShoot from the share sheet.",
    },
    {
      title: "Pan and zoom",
      body: "Tilt your device to pan with the gyroscope, or drag the frame in Touch mode. Pinch to zoom in on a detail.",
    },
    {
      title: "Export multiple formats",
      body: "Record one camera move for several aspect ratios. Preview each video, then share one or use Share All when every version is ready.",
    },
    {
      title: "Turn a photo into a video",
      body: "Start wide on a landscape, then slowly push in on a cabin across the lake. You set the pace.",
    },
    {
      title: "Record a voiceover",
      body: "Keep the original sound, mix in your narration, or replace the soundtrack with your voice.",
    },
    {
      title: "Take the move to your editor",
      body: "Export the motion path as FCPXML for Final Cut Pro, a .jsx script for After Effects, JSON, or CSV.",
    },
  ],
  faqs: [
    {
      question: "How do I convert a landscape video to portrait on iPhone?",
      answer: "Open your clip in ReShoot. Tap the aspect ratio at the top and choose 9:16 for a vertical video. Tap Record to start reframing, tap again to pause, then tap Done to preview and share your clip.",
    },
    {
      question: "How do I export more than one aspect ratio?",
      answer: "Open the aspect ratio picker and turn on Multi-format export. Choose any combination of 9:16, 16:9, 1:1, 4:5, 21:9 and 2:3. The overlapping guides show what stays visible in every version. Each export uses the same timing and camera move.",
    },
    {
      question: "Can I use 4K footage? What resolution will I get?",
      answer: "Yes. ReShoot sizes each HEVC video to the crop that fits your source. A vertical crop uses only part of a wide 4K frame, so the result can be smaller. ReShoot doesn’t enlarge it to hit a resolution preset.",
    },
    {
      question: "Do I need to upload my videos?",
      answer: "No. ReShoot processes your photos and videos on your device. If the original is in iCloud, it may need to download first.",
    },
    {
      question: "Is ReShoot free on iPhone and iPad?",
      answer: "Yes. ReShoot is free to download for iPhone with iOS 18 or later and iPad with iPadOS 18 or later.",
    },
    {
      question: "How can I get help with ReShoot?",
      answer: "Open Settings in ReShoot and tap Email Support, or write to reshoot@37.technology. Tell us which device you’re using and what happened. You don’t need to send your footage.",
    },
  ],
  keywords: [
    "convert landscape video to portrait",
    "crop video on iPhone and iPad",
    "reframe video with gyroscope",
    "change video aspect ratio",
    "export multiple aspect ratios",
    "pan and zoom photos",
    "vertical video for Reels, Shorts and TikTok",
  ],
  seo: {
    title: "ReShoot — Crop & Reframe Video on iPhone and iPad",
    description:
      "Turn landscape video into portrait or square. Pan, zoom and export up to six aspect ratios in one take with ReShoot, free on iPhone and iPad.",
  },
  applicationCategory: "MultimediaApplication",
  theme: {
    accent: "#3d5fd0",
    accentSoft: "#eef1fa",
    accentInk: "#2b3a80",
  },
  tags: ["iOS", "Video", "Creativity"],
  featured: true,
  hero: "/assets/projects/reshoot.png",
  featuredScreenshots: true,
  screenshots: [
    "A vertical frame around a surfer in a wide shot of a breaking wave",
    "A skater framed in ReShoot with controls for panning by gyro or touch",
    "Overlapping crop guides and three selected aspect ratios in the format picker",
    "The same street scene exported in landscape, square and portrait formats",
    "A zoomed view of a lakeside cabin framed within a still photo",
    "ReShoot’s video preview with controls to share one version or all formats",
  ].map((alt, index) => ({
    src: `/assets/projects/reshoot/screenshot-${index + 1}.webp`,
    width: 442,
    height: 960,
    alt,
  })),
  platforms: [
    {
      label: "Download on the App Store",
      url: "https://apps.apple.com/us/app/reshoot-crop-video-reframe/id6753581365",
      kind: "app-store",
    },
  ],
  resources: [
    { label: "Email ReShoot support", url: "mailto:reshoot@37.technology" },
    { label: "Privacy policy", url: "/legal/privacy" },
  ],
  offer: { price: "0", description: "Free download" },
  operatingSystem: "iOS 18 or later, iPadOS 18 or later",
  cta: {
    heading: "Try it with a clip you already have.",
    body: "Download ReShoot for free, then open Photos and share a video to ReShoot.",
  },
};
