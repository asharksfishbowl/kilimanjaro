/** Neon Signal Records — downloads for asharksfishbowl.com Music section.
 *
 * Static fallback stays in sync with the last known good release; the Music
 * page also calls `fetchLatestNsrRelease()` so new GitHub releases show up
 * on the site without a kilimanjaro redeploy.
 */

export type NsrDownload = {
  id: string;
  platform: string;
  label: string;
  filename: string;
  href: string;
  group: "desktop" | "mobile";
};

export type NsrReleaseInfo = {
  version: string;
  tag: string;
  title: string;
  tagline: string;
  description: string;
  repoUrl: string;
  releaseUrl: string;
};

const REPO = "asharksfishbowl/neon-signal-records";
const REPO_URL = `https://github.com/${REPO}`;

const TAGLINE = "Desktop DAW · full mobile DAW";
const DESCRIPTION =
  "Same session workflow on phone and desktop — Session, Arrangement, Generate with desktop grooves + motif/harmony/bass voicing, FluidSynth-timed FluidR3, Web MIDI, Piano, Push, Devices, Levels, bounce WAV.";

/** Last packaged fallback (used until GitHub latest loads, or if the API fails).
 * Keep this equal to the newest GitHub release tag — do not invent versions. */
export const NSR_RELEASE: NsrReleaseInfo = {
  version: "0.3.16",
  tag: "v0.3.16",
  title: "Neon Signal Records",
  tagline: TAGLINE,
  description: DESCRIPTION,
  repoUrl: REPO_URL,
  releaseUrl: `${REPO_URL}/releases/tag/v0.3.16`,
};

const BASE = `${REPO_URL}/releases/download/${NSR_RELEASE.tag}`;

export const NSR_DOWNLOADS: NsrDownload[] = [
  {
    id: "macos",
    platform: "macOS",
    label: "Download for macOS",
    filename: `NeonSignalRecords-${NSR_RELEASE.version}-macos.dmg`,
    href: `${BASE}/NeonSignalRecords-${NSR_RELEASE.version}-macos.dmg`,
    group: "desktop",
  },
  {
    id: "windows",
    platform: "Windows",
    label: "Download for Windows",
    filename: `NeonSignalRecords-${NSR_RELEASE.version}-windows-x64.zip`,
    href: `${BASE}/NeonSignalRecords-${NSR_RELEASE.version}-windows-x64.zip`,
    group: "desktop",
  },
  {
    id: "linux",
    platform: "Linux",
    label: "Download for Linux",
    filename: `NeonSignalRecords-${NSR_RELEASE.version}-linux-x86_64.tar.gz`,
    href: `${BASE}/NeonSignalRecords-${NSR_RELEASE.version}-linux-x86_64.tar.gz`,
    group: "desktop",
  },
  {
    id: "android",
    platform: "Android",
    label: "Download for Android",
    filename: `NeonSignalRecords-${NSR_RELEASE.version}-android.apk`,
    href: `${BASE}/NeonSignalRecords-${NSR_RELEASE.version}-android.apk`,
    group: "mobile",
  },
  {
    id: "ios",
    platform: "iOS",
    label: "Download for iOS",
    filename: `NeonSignalRecords-${NSR_RELEASE.version}-ios.zip`,
    href: `${BASE}/NeonSignalRecords-${NSR_RELEASE.version}-ios.zip`,
    group: "mobile",
  },
];

type GhAsset = { name: string; browser_download_url: string };
type GhRelease = {
  tag_name: string;
  name: string | null;
  html_url: string;
  body: string | null;
  assets: GhAsset[];
};

const PLATFORM_MATCHERS: {
  id: NsrDownload["id"];
  platform: string;
  label: string;
  group: NsrDownload["group"];
  test: (name: string) => boolean;
}[] = [
  {
    id: "macos",
    platform: "macOS",
    label: "Download for macOS",
    group: "desktop",
    test: (n) => /macos\.dmg$/i.test(n),
  },
  {
    id: "windows",
    platform: "Windows",
    label: "Download for Windows",
    group: "desktop",
    test: (n) => /windows.*\.zip$/i.test(n),
  },
  {
    id: "linux",
    platform: "Linux",
    label: "Download for Linux",
    group: "desktop",
    test: (n) => /linux.*\.(tar\.gz|tgz)$/i.test(n),
  },
  {
    id: "android",
    platform: "Android",
    label: "Download for Android",
    group: "mobile",
    test: (n) => /\.apk$/i.test(n),
  },
  {
    id: "ios",
    platform: "iOS",
    label: "Download for iOS",
    group: "mobile",
    test: (n) => /ios\.zip$/i.test(n),
  },
];

function downloadsFromAssets(assets: GhAsset[]): NsrDownload[] {
  const out: NsrDownload[] = [];
  for (const m of PLATFORM_MATCHERS) {
    const asset = assets.find((a) => m.test(a.name));
    if (!asset) continue;
    out.push({
      id: m.id,
      platform: m.platform,
      label: m.label,
      filename: asset.name,
      href: asset.browser_download_url,
      group: m.group,
    });
  }
  return out;
}

export type LatestNsr = {
  release: NsrReleaseInfo;
  downloads: NsrDownload[];
};

/** Pull the newest GitHub release so asharksfishbowl.com tracks NSR versions live. */
export async function fetchLatestNsrRelease(): Promise<LatestNsr> {
  const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!res.ok) throw new Error(`GitHub releases ${res.status}`);
  const data = (await res.json()) as GhRelease;
  const tag = data.tag_name || NSR_RELEASE.tag;
  const version = tag.replace(/^v/i, "");
  const downloads = downloadsFromAssets(data.assets ?? []);
  if (downloads.length < 3) {
    // Incomplete asset set — keep static fallback rather than half-broken buttons.
    throw new Error("Latest release is missing expected download assets");
  }
  return {
    release: {
      version,
      tag,
      title: "Neon Signal Records",
      tagline: TAGLINE,
      description: DESCRIPTION,
      repoUrl: REPO_URL,
      releaseUrl: data.html_url || `${REPO_URL}/releases/tag/${tag}`,
    },
    downloads,
  };
}
