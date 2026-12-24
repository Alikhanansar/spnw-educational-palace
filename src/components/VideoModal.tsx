'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Play, RotateCcw, X } from 'lucide-react';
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
  const [failedVideos, setFailedVideos] = useState<Record<string, boolean>>({});

  useAccessibleOverlay({
    isOpen,
    onClose,
    containerRef: dialogRef,
    initialFocusRef: closeButtonRef,
  });

  useEffect(() => {
    if (!isOpen && activeVideo.current) {
      activeVideo.current.pause();
      activeVideo.current = null;
    }
    return () => {
      if (activeVideo.current) {
        activeVideo.current.pause();
        activeVideo.current = null;
      }
    };
  }, [isOpen]);

  const handlePlayRequest = async (filename: string) => {
    const el = videoRefs.current[filename];
    if (!el) return;

    if (activeVideo.current && activeVideo.current !== el) {
      activeVideo.current.pause();
    }

    setFailedVideos((prev) => (prev[filename] ? { ...prev, [filename]: false } : prev));

    if (el.readyState === 0) {
      el.load();
    }

    try {
      await el.play();
    } catch (error) {
      // Ignore AbortError when another play/pause supersedes this request
      if (error instanceof DOMException && error.name === 'AbortError') {
        return;
      }
      setFailedVideos((prev) => ({ ...prev, [filename]: true }));
    }
  };

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center overflow-x-hidden overflow-y-auto bg-[#061D35]/90 p-3 backdrop-blur-md animate-in fade-in duration-200 sm:p-4"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="video-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-[940px] overflow-x-hidden overflow-y-auto rounded-3xl border border-[#F5B83D]/40 bg-[#061D35] text-white shadow-2xl sm:max-h-[calc(100dvh-2rem)]"
      >
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-[#082746] bg-[#061D35] p-4 sm:p-6">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F5B83D] bg-[#F5B83D]/20 text-[#F5B83D]">
              <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
            </div>
            <div className="min-w-0">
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

        <div className="grid grid-cols-1 gap-5 p-4 sm:p-5 md:grid-cols-3 md:gap-4 lg:gap-5 lg:p-6">
          {videos.map((video) => {
            const hasStarted = Boolean(startedVideos[video.filename]);
            const hasFailed = Boolean(failedVideos[video.filename]);

            return (
              <section
                key={video.filename}
                className="mx-auto flex w-full max-w-[296px] min-w-0 flex-col overflow-hidden rounded-2xl border border-[#F5B83D]/25 bg-[#082746] md:max-w-none"
              >
                <h4 className="flex min-h-[4rem] items-center whitespace-pre-wrap break-words px-4 py-3 text-[15px] font-semibold leading-snug text-[#FFC957] md:min-h-[4.25rem] lg:text-base">
                  {video.title}
                </h4>
                <div className="relative bg-[#041426]">
                  <video
                    ref={(el) => {
                      videoRefs.current[video.filename] = el;
                    }}
                    src={encodeAssetPath(video.src)}
                    width={576}
                    height={1024}
                    className={`block aspect-[9/16] w-full object-contain ${
                      !hasStarted && !hasFailed ? 'cursor-pointer' : ''
                    }`}
                    controls={hasStarted}
                    controlsList="nodownload"
                    preload="metadata"
                    playsInline
                    aria-label={video.title}
                    poster={encodeAssetPath(video.poster)}
                    onClick={() => {
                      if (!hasStarted && !hasFailed) {
                        void handlePlayRequest(video.filename);
                      }
                    }}
                    onPlay={(event) => {
                      if (activeVideo.current && activeVideo.current !== event.currentTarget) {
                        activeVideo.current.pause();
                      }
                      activeVideo.current = event.currentTarget;
                      setFailedVideos((prev) =>
                        prev[video.filename] ? { ...prev, [video.filename]: false } : prev
                      );
                      setStartedVideos((prev) =>
                        prev[video.filename] ? prev : { ...prev, [video.filename]: true }
                      );
                    }}
                    onError={() => {
                      setFailedVideos((prev) => ({ ...prev, [video.filename]: true }));
                    }}
                  >
                    Your browser does not support video playback.
                  </video>

                  {!hasStarted && !hasFailed && (
                    <button
                      type="button"
                      onClick={() => void handlePlayRequest(video.filename)}
                      aria-label={`Play ${video.title}`}
                      className="absolute left-1/2 top-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-[#FFC957] bg-[#F5B83D] text-[#061D35] shadow-[0_8px_24px_rgba(6,29,53,0.55)] transition-transform duration-200 hover:scale-105 hover:bg-[#FFC957] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC957] focus-visible:ring-offset-2 focus-visible:ring-offset-[#041426] motion-reduce:transition-none"
                    >
                      <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                    </button>
                  )}

                  {hasFailed && (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#041426]/90 p-4 text-center">
                      <p className="text-xs text-slate-300">
                        Unable to load video on this connection.
                      </p>
                      <button
                        type="button"
                        onClick={() => void handlePlayRequest(video.filename)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#F5B83D] px-4 py-2 text-xs font-bold text-[#061D35] hover:bg-[#FFC957] cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Retry</span>
                      </button>
                    </div>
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
