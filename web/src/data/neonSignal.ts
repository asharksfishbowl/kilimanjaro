/** Neon Signal Records desktop DAW — GitHub release downloads. */

export type NsrDownload = {
  id: string;
  platform: string;
  label: string;
  filename: string;
  href: string;
};

export const NSR_RELEASE = {
  version: "0.1.0",
  tag: "v0.1.0",
  title: "Neon Signal Records",
  tagline: "Desktop DAW · synthwave studio",
  description:
    "Compose, sequence MIDI, and render night-drive tracks offline. Grab the v0.1.0 build for your machine — same engine that powers the Fishbowl listening room.",
  repoUrl: "https://github.com/asharksfishbowl/neon-signal-records",
  releaseUrl: "https://github.com/asharksfishbowl/neon-signal-records/releases/tag/v0.1.0",
} as const;

const BASE =
  "https://github.com/asharksfishbowl/neon-signal-records/releases/download/v0.1.0";

export const NSR_DOWNLOADS: NsrDownload[] = [
  {
    id: "macos",
    platform: "macOS",
    label: "Download for macOS",
    filename: "NeonSignalRecords-0.1.0-macos.dmg",
    href: `${BASE}/NeonSignalRecords-0.1.0-macos.dmg`,
  },
  {
    id: "windows",
    platform: "Windows",
    label: "Download for Windows",
    filename: "NeonSignalRecords-0.1.0-windows-x64.zip",
    href: `${BASE}/NeonSignalRecords-0.1.0-windows-x64.zip`,
  },
  {
    id: "linux",
    platform: "Linux",
    label: "Download for Linux",
    filename: "NeonSignalRecords-0.1.0-linux-x86_64.tar.gz",
    href: `${BASE}/NeonSignalRecords-0.1.0-linux-x86_64.tar.gz`,
  },
];
