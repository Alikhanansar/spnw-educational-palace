'use client';

import { useEffect, useRef, useState } from 'react';

const playbackSpeeds = [0.5, 0.75, 1] as const;
type PlaybackSpeed = (typeof playbackSpeeds)[number];

export default function TeachersVideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playbackSpeed, setPlaybackSpeed] = useState<PlaybackSpeed>(0.75);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.75;
    }
  }, []);

  const applyPlaybackSpeed = (video: HTMLVideoElement) => {
    video.playbackRate = playbackSpeed;
  };

  const selectPlaybackSpeed = (speed: PlaybackSpeed) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  };

  return (
    <section
      aria-labelledby="teachers-video-heading"
      className="overflow-hidden border-b border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <div className="mb-3 inline-flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#F5B83D]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#8F5E06]">
              Our Faculty
            </span>
            <span className="h-[2px] w-8 bg-[#F5B83D]" aria-hidden="true" />
          </div>
          <h2
            id="teachers-video-heading"
            className="font-serif text-3xl font-bold leading-tight tracking-tight text-[#061D35] sm:text-4xl lg:text-5xl"
          >
            Meet Our Dedicated Faculty
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#506683] sm:text-lg">
            The people behind our commitment to quality education and excellence.
          </p>
        </div>

        <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[#F5B83D]/40 bg-[#061D35] p-2.5 shadow-[0_24px_60px_rgba(6,29,53,0.18)] sm:rounded-3xl sm:p-4">
          <div className="flex justify-center overflow-hidden rounded-xl bg-[#041426] sm:rounded-2xl">
            <video
              ref={videoRef}
              className="mx-auto block aspect-[9/16] h-auto max-h-[75vh] w-full max-w-sm object-contain"
              width={576}
              height={1024}
              controls
              preload="none"
              playsInline
              aria-label="All SPNW Educational Palace teachers"
              onLoadedMetadata={(event) => applyPlaybackSpeed(event.currentTarget)}
              onPlay={(event) => applyPlaybackSpeed(event.currentTarget)}
            >
              <source
                src="/our%20videos/all%20teachers%20video.mp4"
                type="video/mp4"
              />
              Your browser does not support video playback.
            </video>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 px-2 pb-1 pt-3 sm:flex-row sm:px-1 sm:pt-4">
            <p className="text-xs font-medium text-slate-300">
              Enjoy the stories and people that make SPNW special.
            </p>
            <div
              aria-label="Playback speed"
              className="flex items-center gap-1.5"
              role="group"
            >
              <span className="mr-1 text-xs font-semibold text-slate-300">Speed</span>
              {playbackSpeeds.map((speed) => (
                <button
                  key={speed}
                  type="button"
                  aria-pressed={playbackSpeed === speed}
                  onClick={() => selectPlaybackSpeed(speed)}
                  className={`min-h-9 rounded-lg border px-3 text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061D35] ${
                    playbackSpeed === speed
                      ? 'border-[#F5B83D] bg-[#F5B83D] text-[#061D35]'
                      : 'border-white/20 bg-white/5 text-white hover:border-[#F5B83D]/70 hover:bg-white/10'
                  }`}
                >
                  {speed}×
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
