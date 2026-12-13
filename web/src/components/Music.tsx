import { useEffect, useState } from "react";
import type { MusicClip, Track } from "../data/sample";
import {
  fetchLatestNsrRelease,
  NSR_DOWNLOADS,
  NSR_RELEASE,
  type NsrDownload,
  type NsrReleaseInfo,
} from "../data/neonSignal";
import { OsIcon } from "./OsIcon";

type Props = {
  tracks: Track[];
  clips: MusicClip[];
};

function DownloadButton({
  dl,
  active,
  onActivate,
}: {
  dl: NsrDownload;
  active: boolean;
  onActivate: () => void;
}) {
  return (
    <a
      className={active ? "btn btn-primary nsr-dl-btn" : "btn btn-ghost nsr-dl-btn"}
      href={dl.href}
      download={dl.filename}
      aria-pressed={active}
      onPointerDown={onActivate}
      onClick={onActivate}
    >
      <OsIcon id={dl.id} />
      <span>{dl.label}</span>
    </a>
  );
}

const SPOTIFY_ALBUM = {
  title: "Living from a place of love :)",
  url: "https://open.spotify.com/album/4HVfHr9Ah4ckA9ZWEq1uoK",
  embed:
    "https://open.spotify.com/embed/album/4HVfHr9Ah4ckA9ZWEq1uoK?utm_source=generator&theme=0",
};

function formatDuration(sec: number) {
  if (!sec) return "Album";
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function Music({ tracks, clips }: Props) {
  const listTracks = tracks.filter((t) => t.id !== "t-spotify-album");
  const [activeDownload, setActiveDownload] = useState<string | null>(null);
  const [release, setRelease] = useState<NsrReleaseInfo>(NSR_RELEASE);
  const [downloads, setDownloads] = useState<NsrDownload[]>(NSR_DOWNLOADS);

  // Track GitHub latest so asharksfishbowl.com picks up new NSR versions automatically.
  useEffect(() => {
    let cancelled = false;
    fetchLatestNsrRelease()
      .then((latest) => {
        if (cancelled) return;
        setRelease(latest.release);
        setDownloads(latest.downloads);
      })
      .catch(() => {
        /* keep static fallback */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="section" id="music">
      <div className="section-head">
        <h2>Music</h2>
        <p>
          Desktop + mobile DAW downloads, a featured Spotify album, and Fishbowl neon night-drive
          drops.
        </p>
      </div>

      <div className="nsr-download" id="neon-signal">
        <div className="nsr-download-copy">
          <p className="nsr-kicker">Release · {release.tag}</p>
          <h3>{release.title}</h3>
          <p className="nsr-tagline">{release.tagline}</p>
          <p>{release.description}</p>
          <p className="nsr-group-label">Desktop DAW</p>
          <div className="nsr-actions">
            {downloads
              .filter((dl) => dl.group === "desktop")
              .map((dl) => (
                <DownloadButton
                  key={dl.id}
                  dl={dl}
                  active={activeDownload === dl.id}
                  onActivate={() => setActiveDownload(dl.id)}
                />
              ))}
          </div>
          <p className="nsr-group-label">Mobile DAW</p>
          <div className="nsr-actions">
            {downloads
              .filter((dl) => dl.group === "mobile")
              .map((dl) => (
                <DownloadButton
                  key={dl.id}
                  dl={dl}
                  active={activeDownload === dl.id}
                  onActivate={() => setActiveDownload(dl.id)}
                />
              ))}
            <a
              className="btn btn-ghost"
              href={release.releaseUrl}
              target="_blank"
              rel="noreferrer"
            >
              All releases
            </a>
            <a
              className="btn btn-ghost"
              href="https://github.com/asharksfishbowl/neon-signal-records/issues/new?labels=bug&title=Feedback%20from%20asharksfishbowl.com"
              target="_blank"
              rel="noreferrer"
            >
              Report an issue
            </a>
            <a
              className="btn btn-ghost"
              href={release.repoUrl}
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub
            </a>
            <a
              className="btn btn-ghost"
              href="https://github.com/sponsors/asharksfishbowl"
              target="_blank"
              rel="noreferrer"
            >
              Donate / Sponsor
            </a>
          </div>
          <p className="nsr-update-note">
            Desktop and mobile apps check GitHub for new builds on launch — use Settings → About →
            Check for updates, or grab the latest download here after each release.
          </p>
        </div>
        <ul className="nsr-platforms" aria-label="Supported platforms">
          {downloads.map((dl) => (
            <li
              key={dl.id}
              className={activeDownload === dl.id ? "is-active" : undefined}
            >
              <span className="nsr-platform-name">
                <OsIcon id={dl.id} className="os-icon os-icon-sm" />
                {dl.platform}
                {dl.group === "mobile" ? " · mobile" : ""}
              </span>
              <span className="nsr-platform-file">{dl.filename}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="spotify-feature">
        <div className="spotify-copy">
          <p className="spotify-kicker">Now playing · Spotify</p>
          <h3>{SPOTIFY_ALBUM.title}</h3>
          <p>
            Full album listen — stream on Spotify or keep scrolling the Fishbowl night drive
            cuts below.
          </p>
          <a
            className="btn btn-primary"
            href={SPOTIFY_ALBUM.url}
            target="_blank"
            rel="noreferrer"
          >
            Open on Spotify
          </a>
        </div>
        <div className="spotify-embed">
          <iframe
            title={`Spotify album: ${SPOTIFY_ALBUM.title}`}
            src={SPOTIFY_ALBUM.embed}
            width="100%"
            height={480}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture; web-share"
            allowFullScreen
            loading="eager"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>

      <div className="music-board">
        {listTracks.map((t, idx) => {
          const clip = clips[idx % clips.length];
          return (
            <article key={t.id} className="track">
              <div>
                <h3>{t.title}</h3>
                <div className="meta">
                  {t.artist} · {t.mood}
                  {t.bpm ? ` · ${t.bpm} BPM` : ""} · {formatDuration(t.duration_sec)}
                </div>
              </div>
              <div className="wave" aria-hidden>
                {(clip?.waveform ?? [0.4, 0.7, 0.5, 0.9, 0.6, 0.8, 0.5, 0.7]).map(
                  (h, i) => (
                    <i
                      key={`${t.id}-${i}`}
                      style={{
                        height: `${Math.max(8, h * 36)}px`,
                        ["--i" as string]: i,
                      }}
                    />
                  ),
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
