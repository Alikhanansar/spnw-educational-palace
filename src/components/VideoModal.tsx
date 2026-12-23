'use client';

import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Play, X } from 'lucide-react';
import { useAccessibleOverlay } from '@/hooks/useAccessibleOverlay';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function encodeAssetPath(assetPath: string): string {
  return assetPath
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
}

const videos = [
  {
    filename: 'GRADUATION  1,2026PM.mp4',
    title: 'A Celebration of Achievement',
    src: '/our videos/GRADUATION  1,2026PM.mp4',
    poster: '/images/video-thumbnails/graduation-video-1.webp',
  },
  {
    filename: 'GRADUATION 2,2026.mp4',
    title: 'Moments to Remember',
    src: '/our videos/GRADUATION 2,2026.mp4',
    poster: '/images/video-thumbnails/graduation-video-2.webp',
  },
  {
    filename: 'all teachers video.mp4',
    title: 'Meet Our Faculty Members',
    src: '/our videos/all teachers video.mp4',
    poster: '/images/video-thumbnails/male-faculty-video.webp',
  },
];

export default function VideoModal({ isOpen, onClose }: VideoModalProps) {
  const activeVideo = useRef<HTMLVideoElement | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [startedVideos, setStartedVideos] = useState<Record<string, boolean>>({});

  useAccessibleOverlay({
    isOpen,
    onClose,
    containerRef: dialogRef,
    initialFocusRef: closeButtonRef,
  });

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-[#061D35]/90 p-3 backdrop-blur-md animate-in fade-in duration-200 sm:p-4"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="video-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-5xl overflow-y-auto rounded-3xl border border-[#F5B83D]/40 bg-[#061D35] text-white shadow-2xl sm:max-h-[calc(100dvh-2rem)]"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#082746] bg-[#061D35] p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F5B83D] bg-[#F5B83D]/20 text-[#F5B83D]">
              <Play className="ml-0.5 h-4 w-4 fill-current" />
            </div>
            <div>
              <h3 id="video-modal-title" className="font-serif text-lg font-bold text-white">
                Watch Our Videos
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Graduation ceremonies and our faculty
              </p>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-full p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D]"
            aria-label="Close video gallery"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-wrap items-stretch justify-center gap-4 p-4 sm:gap-5 sm:p-6">
          {videos.map((video) => {
            const hasStarted = Boolean(startedVideos[video.filename]);

            return (
              <section
                key={video.filename}
                style={{ width: 'min(100%, 284px, calc((100dvh - 15rem) * 9 / 16))' }}
                className="flex min-w-0 shrink-0 flex-col overflow-hidden rounded-2xl border border-[#F5B83D]/25 bg-[#082746]"
              >
                <h4 className="flex min-h-[3.5rem] items-center whitespace-pre-wrap break-words px-4 py-3 font-semibold text-[#FFC957]">
                  {video.title}
                </h4>
                <div className="relative flex-1 bg-[#041426]">
                  <video
                    ref={(el) => {
                      videoRefs.current[video.filename] = el;
                    }}
                    width={576}
                    height={1024}
                    className="block aspect-[9/16] w-full object-contain"
                    controls
                    preload="none"
                    playsInline
                    aria-label={video.title}
                    poster={encodeAssetPath(video.poster)}
                    onPlay={(event) => {
                      if (activeVideo.current && activeVideo.current !== event.currentTarget) {
                        activeVideo.current.pause();
                      }
                      activeVideo.current = event.currentTarget;
                      setStartedVideos((prev) =>
                        prev[video.filename] ? prev : { ...prev, [video.filename]: true }
                      );
                    }}
                  >
                    <source src={encodeAssetPath(video.src)} type="video/mp4" />
                    Your browser does not support video playback.
                  </video>

                  {!hasStarted && (
                    <button
                      type="button"
                      onClick={() => {
                        const el = videoRefs.current[video.filename];
                        if (el) {
                          void el.play();
                        }
                      }}
                      aria-label={`Play ${video.title}`}
                      className="absolute left-1/2 top-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-[#FFC957] bg-[#F5B83D] text-[#061D35] shadow-[0_8px_24px_rgba(6,29,53,0.55)] transition-transform duration-200 hover:scale-105 hover:bg-[#FFC957] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC957] focus-visible:ring-offset-2 focus-visible:ring-offset-[#041426] motion-reduce:transition-none"
                    >
                      <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>,
    document.body
  );
}
