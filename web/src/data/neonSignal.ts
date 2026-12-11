/** Neon Signal Records — GitHub release downloads (desktop DAW + mobile DAW). */

export type NsrDownload = {
  id: string;
  platform: string;
  label: string;
  filename: string;
  href: string;
  group: "desktop" | "mobile";
};

export const NSR_RELEASE = {
  version: "0.3.1",
  tag: "v0.3.1",
  title: "Neon Signal Records",
  tagline: "Desktop DAW · full mobile DAW",
  description:
    "Same session workflow on phone and desktop — Session, Arrangement, Generate, Piano guide, Push, Devices, Levels, bounce WAV. Mobile piano fits the screen; instruments match the desktop set (procedural synths; FluidR3 still desktop-only).",
  repoUrl: "https://github.com/asharksfishbowl/neon-signal-records",
  releaseUrl: "https://github.com/asharksfishbowl/neon-signal-records/releases/tag/v0.3.1",
} as const;

const BASE =
  "https://github.com/asharksfishbowl/neon-signal-records/releases/download/v0.3.1";

export const NSR_DOWNLOADS: NsrDownload[] = [
  {
    id: "macos",
    platform: "macOS",
    label: "Download for macOS",
    filename: "NeonSignalRecords-0.3.1-macos.dmg",
    href: `${BASE}/NeonSignalRecords-0.3.1-macos.dmg`,
    group: "desktop",
  },
  {
    id: "windows",
    platform: "Windows",
    label: "Download for Windows",
    filename: "NeonSignalRecords-0.3.1-windows-x64.zip",
    href: `${BASE}/NeonSignalRecords-0.3.1-windows-x64.zip`,
    group: "desktop",
  },
  {
    id: "linux",
    platform: "Linux",
    label: "Download for Linux",
    filename: "NeonSignalRecords-0.3.1-linux-x86_64.tar.gz",
    href: `${BASE}/NeonSignalRecords-0.3.1-linux-x86_64.tar.gz`,
    group: "desktop",
  },
  {
    id: "android",
    platform: "Android",
    label: "Download for Android",
    filename: "NeonSignalRecords-0.3.1-android.apk",
    href: `${BASE}/NeonSignalRecords-0.3.1-android.apk`,
    group: "mobile",
  },
  {
    id: "ios",
    platform: "iOS",
    label: "Download for iOS",
    filename: "NeonSignalRecords-0.3.1-ios.zip",
    href: `${BASE}/NeonSignalRecords-0.3.1-ios.zip`,
    group: "mobile",
  },
];
