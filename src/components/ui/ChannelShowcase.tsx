"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { videoUrl } from "../../lib/r2";
import { isTouchDevice } from "../../lib/is-touch";
import { usePlayback } from "../../lib/context/PlaybackContext";

interface Channel {
  name: string;
  milestone: string;
  description: string;
  image: string;
  link?: string;
  popularLabel?: string;
  videos: { title: string; link: string; thumbnail: string; views: string }[];
  reels?: { title: string; link: string; thumbnail: string; views: string }[];
  isInstagram?: boolean;
}

interface ChannelShowcaseProps {
  channels: Channel[];
}

function getVideoId(url: string): string {
  const match = url.match(/youtu\.be\/([^?]+)/);
  return match ? match[1] : "";
}

function isLocalVideoFile(url: string): boolean {
  return url.endsWith(".mp4") || url.endsWith(".webm") || url.endsWith(".mov");
}

function VideoCard({
  video,
  index,
  isActive,
  onHover,
  onLeave,
  onSelect,
}: {
  video: { title: string; link: string; thumbnail: string; views: string };
  index: number;
  isActive: boolean;
  onHover: (index: number) => void;
  onLeave: () => void;
  onSelect: (index: number) => void;
}) {
  const playbackId = useId();
  const { activeId, play, stop } = usePlayback();
  const [hoverPlaying, setHoverPlaying] = useState(false);
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const videoId = getVideoId(video.link);
  const touchPlaying = activeId === playbackId;
  const playing = hoverPlaying || touchPlaying;

  useEffect(() => () => stop(playbackId), [playbackId, stop]);

  useEffect(() => {
    if (!playing || !videoId) return;

    const command = JSON.stringify({ event: "command", func: "playVideo", args: "" });
    const sendPlay = () => iframeRef.current?.contentWindow?.postMessage(command, "*");
    sendPlay();
    const timer = window.setTimeout(sendPlay, 700);
    return () => window.clearTimeout(timer);
  }, [playing, videoId]);

  const handleMouseEnter = () => {
    setHoverPlaying(true);
    onHover(index);
  };

  const handleMouseLeave = () => {
    setHoverPlaying(false);
    onLeave();
  };

  return (
    <motion.a
      ref={anchorRef}
      href={video.link || undefined}
      target={video.link ? "_blank" : undefined}
      rel={video.link ? "noopener noreferrer" : undefined}
      onClick={(event) => {
        onSelect(index);
        if (isTouchDevice() && videoId && !touchPlaying) {
          event.preventDefault();
          play(playbackId, anchorRef.current);
        }
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative block w-full aspect-video rounded-[var(--radius)] border bg-bg-tertiary overflow-hidden group ${
        isActive ? "border-2 border-accent/50" : "border-border"
      }`}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      {playing && videoId ? (
        <iframe
          ref={iframeRef}
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&controls=1&loop=1&playlist=${videoId}&enablejsapi=1`}
          className="absolute inset-0 w-full h-full"
          allow="autoplay; encrypted-media"
          allowFullScreen
        />
      ) : (
        <>
          {video.thumbnail ? (
            <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs text-text-tertiary">Video</span>
            </div>
          )}
          {/* Play icon overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-colors">
            <div className="opacity-100 transition-opacity">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="24" fill="rgba(0,0,0,0.6)" />
                <path d="M19 16l16 8-16 8V16z" fill="white" />
              </svg>
            </div>
          </div>
        </>
      )}
      {video.views && (
        <div className="absolute bottom-2 right-2 rounded-full bg-black/70 px-2 py-0.5 text-xs font-medium text-white">
          {video.views} views
        </div>
      )}
    </motion.a>
  );
}

function ReelCard({
  reel,
  index,
}: {
  reel: { title: string; link: string; thumbnail: string; views: string };
  index: number;
}) {
  const playbackId = useId();
  const { activeId, play, stop } = usePlayback();
  const [hoverPlaying, setHoverPlaying] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const touchPlaying = activeId === playbackId;
  const playing = hoverPlaying || touchPlaying;

  useEffect(() => {
    if (!playing) videoRef.current?.pause();
  }, [playing]);

  useEffect(() => () => stop(playbackId), [playbackId, stop]);

  const handleClick = () => {
    if (isTouchDevice() && isLocalVideoFile(reel.link) && !touchPlaying) {
      play(playbackId, buttonRef.current);
      requestAnimationFrame(() => {
        videoRef.current?.play().catch(() => {});
      });
      return;
    }
    if (reel.link) window.open(videoUrl(reel.link), "_blank", "noopener,noreferrer");
  };

  return (
    <motion.button
      ref={buttonRef}
      onClick={handleClick}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHoverPlaying(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setHoverPlaying(false);
      }}
      className="group relative aspect-[9/16] rounded-[var(--radius)] border border-border bg-bg-tertiary overflow-hidden"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      {playing && isLocalVideoFile(reel.link) ? (
        <video
          ref={videoRef}
          src={videoUrl(reel.link)}
          poster={reel.thumbnail || undefined}
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          loop
          playsInline
        />
      ) : reel.thumbnail ? (
        <img src={reel.thumbnail} alt={reel.title} className="w-full h-full object-cover" />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs text-text-tertiary">Reel {index + 1}</span>
        </div>
      )}
      {playing && isLocalVideoFile(reel.link) && (
        <div className="absolute bottom-2 right-2 rounded-full bg-black/70 px-2 py-0.5 text-xs font-medium text-white">
          {reel.views || "Play"}
        </div>
      )}
    </motion.button>
  );
}

export function ChannelShowcase({ channels }: ChannelShowcaseProps) {
  const { stop } = usePlayback();
  const [activeChannel, setActiveChannel] = useState(0);
  const [activeVideo, setActiveVideo] = useState(1);

  const channel = channels[activeChannel];
  const videos = channel.videos;

  return (
    <div>
      {/* Channel selector */}
      <div className="grid grid-cols-2 gap-3 mb-8 sm:flex sm:flex-wrap sm:gap-4">
        {channels.map((ch, i) => (
          <button
            key={ch.name}
            onClick={() => { setActiveChannel(i); setActiveVideo(1); stop(); }}
            className={`flex flex-col items-center justify-center gap-2 rounded-[var(--radius)] border px-3 py-3 text-center transition-colors ${
              channels.length !== 2 ? "last:col-span-2" : ""
            } sm:flex-row sm:items-center sm:justify-start sm:gap-4 sm:px-6 sm:py-4 sm:text-left sm:last:col-span-1 ${
              i === activeChannel
                ? "border-accent/50 bg-accent-dim"
                : "border-border hover:border-accent/30"
            }`}
          >
            <div className="relative">
              <img
                src={ch.image}
                alt={ch.name}
                className={`h-10 w-10 object-cover sm:h-12 sm:w-12 ${
                  ch.isInstagram ? "rounded-full ring-2 ring-pink-500" : "rounded-full ring-2 ring-red-500"
                }`}
              />
              {ch.isInstagram && (
                <span className="absolute -bottom-1 -right-1 bg-pink-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  IG
                </span>
              )}
              {!ch.isInstagram && (
                <span className="absolute -bottom-1 -right-1 bg-red-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  YT
                </span>
              )}
            </div>
            <div>
              <div className="font-display text-sm font-semibold sm:text-base">{ch.name}</div>
              <div className="text-xs text-accent sm:text-sm">{ch.milestone}</div>
            </div>
          </button>
        ))}
      </div>

      {/* Channel info */}
      <Reveal key={activeChannel}>
        <p className="text-text-secondary mb-8 max-w-2xl">{channel.description}</p>
        {channel.link && (
          <a
            href={channel.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-8 inline-flex min-h-11 items-center text-sm font-medium text-accent hover:underline"
          >
            Visit channel →
          </a>
        )}
      </Reveal>

      {/* Popular videos label */}
      {channel.popularLabel && (
        <div className="mb-4 flex items-center gap-3">
          <span className="text-sm font-semibold text-accent uppercase tracking-wider">
            {channel.popularLabel}
          </span>
          <span className="text-xs text-text-tertiary">— most viewed videos on the channel</span>
        </div>
      )}

      {/* Video layout: left, center, right */}
      <div className="mx-auto grid max-w-xl grid-cols-2 gap-3 sm:mx-0 sm:max-w-none sm:grid-cols-3 sm:gap-4 sm:items-center">
        {videos.map((video, i) => (
          <div key={video.link} className="last:col-span-2 last:mx-auto last:w-1/2 sm:contents">
            <VideoCard
              video={video}
              index={i}
              isActive={activeVideo === i}
              onHover={(index) => setActiveVideo(index)}
              onLeave={() => {}}
              onSelect={(index) => setActiveVideo(index)}
            />
          </div>
        ))}
      </div>

      {!channel.isInstagram && videos.length > 0 && (
        <div className="mt-4 text-center">
          <div className="line-clamp-2 min-h-[2.5rem] text-sm font-medium text-text sm:line-clamp-none sm:min-h-0">
            {videos[activeVideo]?.title || "Video title"}
          </div>
          {videos[activeVideo]?.views && (
            <div className="text-xs text-text-tertiary mt-1">
              {videos[activeVideo].views} views
            </div>
          )}
        </div>
      )}

      {/* Instagram Reels */}
      {channel.reels && channel.reels.length > 0 && (
        <div className="mt-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">
              Instagram Reels
            </span>
            <span className="text-xs text-text-tertiary">— short format content</span>
          </div>
          <div className="flex justify-center gap-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {channel.reels.map((reel, i) => (
                  <ReelCard key={i} reel={reel} index={i} />
                ))}
              </div>
            </div>
        </div>
      )}
    </div>
  );
}
