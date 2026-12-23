'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowRight } from 'lucide-react';
import {
  ManagingDirector,
  CropCoordinates,
  getCropCoordinates,
} from '@/data/teachersData';
import { homeLeadershipList } from '@/data/homeLeadershipData';
import { ApiTeacher, teachersService } from '@/services';
import { resolveMediaUrl } from '@/utils';

const LeadershipBiographyModal = dynamic(
  () => import('../teachers/LeadershipBiographyModal'),
  { ssr: false }
);

const HOME_LEADER_IMAGE_MAP: Record<string, string> = {
  '/images/directors/rahmat-ullah.jpeg': '/images/home/leader-rahmat.webp',
  '/images/managingDirectors/rahmat-ullah.jpeg': '/images/home/leader-rahmat.webp',
  '/images/directors/hayat-ullah.jpeg': '/images/home/leader-hayat.webp',
  '/images/managingDirectors/hayat-ullah.jpeg': '/images/home/leader-hayat.webp',
  '/images/managingDirectors/wilayat-wali.jpeg': '/images/home/leader-wilayat.webp',
  '/images/directors/nasr-ullah.jpeg': '/images/home/leader-nasr.webp',
  '/images/managingDirectors/nasr-ullah.jpeg': '/images/home/leader-nasr.webp',
  '/images/teachers/sami-ullah.jpeg': '/images/home/leader-sami.webp',
};

function resolveHomeLeaderImage(src: string): string {
  return HOME_LEADER_IMAGE_MAP[src] || src;
}

function isExternalUnoptimized(src: string): boolean {
  return (
    src.startsWith('http://') ||
    (src.startsWith('https://') && !src.includes('res.cloudinary.com'))
  );
}

interface ProfileImageProps {
  src: string;
  fallbackSrc: string;
  alt: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
  cropCoordinates?: CropCoordinates;
}

function ResilientProfileImage({
  src,
  fallbackSrc,
  alt,
  className = 'leadership-photo object-cover',
  sizes = '(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(50vw - 36px), 384px',
  cropCoordinates,
}: ProfileImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const rawSrc = failedSrc === src ? fallbackSrc : src;
  const imgSrc = resolveHomeLeaderImage(rawSrc || fallbackSrc);
  const crop = getCropCoordinates(cropCoordinates);

  return (
    <Image
      src={encodeURI(imgSrc)}
      alt={alt}
      fill
      loading="lazy"
      sizes={sizes}
      style={{
        objectPosition: `${crop.bgX}% ${crop.bgY}%`,
      }}
      className={className}
      unoptimized={isExternalUnoptimized(imgSrc)}
      onError={() => {
        if (src && failedSrc !== src && fallbackSrc && src !== fallbackSrc) {
          setFailedSrc(src);
        }
      }}
    />
  );
}

const staticLeadershipPool: ManagingDirector[] = homeLeadershipList;

function mapDirectorListFromApi(apiTeachers: ApiTeacher[]): ManagingDirector[] {
  return [...apiTeachers]
    .filter((d) => d.isActive !== false && d.facultyGroup === 'director')
    .sort((a, b) => {
      const orderA = typeof a.displayOrder === 'number' ? a.displayOrder : Number.MAX_SAFE_INTEGER;
      const orderB = typeof b.displayOrder === 'number' ? b.displayOrder : Number.MAX_SAFE_INTEGER;
      return orderA - orderB;
    })
    .map((d) => {
      const fallback = d.fallbackImage || '/images/directors/rahmat-ullah.jpeg';
      return {
        id: d._id || d.externalId || d.name,
        name: d.name,
        role: d.role,
        designation: d.designation || d.role,
        department: d.department || '',
        qualification: d.qualification || '',
        bio: d.bio,
        excerpt: d.excerpt || d.bio,
        fullBiography: d.fullBiography || d.bio,
        image: resolveMediaUrl(d.image, fallback),
        fallbackImage: fallback,
        cropCoordinates: getCropCoordinates(d.cropCoordinates),
      };
    });
}

export default function TeachersPreview() {
  const [directors, setDirectors] = useState<ManagingDirector[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedLeader, setSelectedLeader] = useState<ManagingDirector | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let isMounted = true;
    let started = false;

    const loadDirectors = () => {
      if (started) return;
      started = true;
      teachersService
        .list({ facultyGroup: 'director' })
        .then((apiTeachers) => {
          if (!isMounted) return;
          setDirectors(mapDirectorListFromApi(apiTeachers || []));
        })
        .catch(() => {
          if (!isMounted) return;
          // Offline / API failure fallback only
          setDirectors(staticLeadershipPool);
        })
        .finally(() => {
          if (isMounted) {
            setIsLoading(false);
          }
        });
    };

    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      loadDirectors();
      return () => {
        isMounted = false;
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          loadDirectors();
        }
      },
      { rootMargin: '500px 0px' }
    );
    observer.observe(el);

    return () => {
      isMounted = false;
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="teachers-preview"
      className="py-16 sm:py-24 bg-[#F5F8FC] relative overflow-hidden"
      aria-labelledby="teachers-preview-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-14">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-6 h-[2px] bg-[#F5B83D]" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#8F5E06]">
              THE PEOPLE BEHIND SPNW
            </span>
          </div>

          <h2
            id="teachers-preview-heading"
            className="font-sans text-2xl sm:text-3xl lg:text-[2.5rem] font-bold tracking-[-0.015em] text-[#061D35] leading-[1.2]"
          >
            Meet Our Leadership
          </h2>

          <p className="text-[15px] sm:text-base text-[#475569] mt-3 max-w-2xl leading-relaxed">
            Meet the dedicated leaders shaping academic excellence and guiding the future of SPNW Educational Palace.
          </p>
        </div>

        {isLoading ? (
          <div className="space-y-6 lg:space-y-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {[0, 1, 2].map((idx) => (
                <div key={idx} className="h-[420px] rounded-2xl border border-slate-200 bg-white animate-pulse" />
              ))}
            </div>
            <div className="flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:justify-center lg:gap-8">
              {[3, 4].map((idx) => (
                <div key={idx} className="h-[420px] w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4rem)/3)] rounded-2xl border border-slate-200 bg-white animate-pulse" />
              ))}
            </div>
          </div>
        ) : directors.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center text-sm text-[#475569]">
            Leadership profiles are currently being updated.
          </div>
        ) : (
        <div className="space-y-6 lg:space-y-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8 items-stretch">
            {directors.slice(0, 3).map((leader) => (
              <article
                key={leader.id}
                className="leadership-card group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-navy-card"
              >
                <div className="relative w-full aspect-[4/3.6] shrink-0 overflow-hidden border-b border-[#F5B83D]/50 bg-slate-100">
                  <ResilientProfileImage
                    src={leader.image}
                    fallbackSrc={leader.fallbackImage}
                    alt={`${leader.name} - ${leader.designation?.trim() || leader.role.trim()}`}
                    cropCoordinates={leader.cropCoordinates}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 540px"
                  />
                </div>

                <div className="flex flex-1 flex-col px-5 py-5 sm:px-6 sm:py-6">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8F5E06] break-words">
                    {leader.designation?.trim() || leader.role.trim()}
                  </p>
                  <h3 className="font-sans text-lg font-bold tracking-[-0.01em] leading-snug text-[#061D35] sm:text-xl">
                    {leader.name}
                  </h3>
                  {leader.department && (
                    <p className="mt-2 text-xs font-semibold leading-relaxed text-[#506683] sm:text-sm break-words">
                      {leader.department}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {leader.excerpt || leader.bio}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedLeader(leader)}
                    className="mt-auto pt-5 inline-flex items-center gap-2 self-start text-sm font-bold text-[#061D35] transition-colors hover:text-[#8F5E06] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] focus-visible:ring-offset-2 cursor-pointer"
                  >
                    <span>View Profile</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {directors.length > 3 && (
          <div className="flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:items-stretch sm:justify-center lg:gap-8">
            {directors.slice(3).map((leader) => (
              <article
                key={leader.id}
                className="leadership-card group flex w-full flex-col self-stretch overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-navy-card sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4rem)/3)]"
              >
                <div className="relative w-full aspect-[4/3.6] shrink-0 overflow-hidden border-b border-[#F5B83D]/50 bg-slate-100">
                  <ResilientProfileImage
                    src={leader.image}
                    fallbackSrc={leader.fallbackImage}
                    alt={`${leader.name} - ${leader.designation?.trim() || leader.role.trim()}`}
                    cropCoordinates={leader.cropCoordinates}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 420px"
                  />
                </div>

                <div className="flex flex-1 flex-col px-5 py-5 sm:px-6 sm:py-6">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8F5E06] break-words">
                    {leader.designation?.trim() || leader.role.trim()}
                  </p>
                  <h3 className="font-sans text-lg font-bold tracking-[-0.01em] leading-snug text-[#061D35] sm:text-xl">
                    {leader.name}
                  </h3>
                  {leader.department && (
                    <p className="mt-2 text-xs font-semibold leading-relaxed text-[#506683] sm:text-sm break-words">
                      {leader.department}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {leader.excerpt || leader.bio}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedLeader(leader)}
                    className="mt-auto pt-5 inline-flex items-center gap-2 self-start text-sm font-bold text-[#061D35] transition-colors hover:text-[#8F5E06] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] focus-visible:ring-offset-2 cursor-pointer"
                  >
                    <span>View Profile</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
          )}
        </div>
        )}

        <div className="mt-12 rounded-2xl border border-[#082746] bg-[#061D35] px-5 py-8 text-center sm:px-8 sm:py-10">
          <h3 className="font-sans text-xl font-bold text-white sm:text-2xl">
            Discover Our Full Teaching Team
          </h3>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Get to know the dedicated teachers and academic professionals who support our students throughout their learning journey.
          </p>
          <div className="mt-6">
            <Link
              href="/teachers"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#F5B83D]/50 bg-[#061D35] px-6 py-3 text-sm font-bold text-white shadow-md transition-colors hover:border-[#F5B83D] hover:bg-[#082746] hover:text-[#F5B83D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061D35]"
            >
              <span>Meet Our Full Teaching Team</span>
              <ArrowRight className="h-4 w-4 text-[#F5B83D]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {selectedLeader && (
        <LeadershipBiographyModal
          director={selectedLeader}
          isOpen={!!selectedLeader}
          onClose={() => setSelectedLeader(null)}
        />
      )}
    </section>
  );
}
