"use client";

import { useEffect, useState } from "react";
import { Director } from "@/lib/db";

const fallbackDirectors: Director[] = [
  {
    id: "dir-1",
    name: "Managing Director 01",
    role: "Managing Director",
    title: "Executive Leadership",
    bio: "Dedicated to academic excellence, educational innovation, and creating a supportive learning environment for students.",
    photo: "/images/director.jpg",
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "dir-2",
    name: "Managing Director 02",
    role: "Managing Director",
    title: "Academic Operations",
    bio: "Focused on maintaining effective academic programs and developing practical learning opportunities for students.",
    photo: "/images/director-2.jpg",
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "dir-3",
    name: "Managing Director 03",
    role: "Managing Director",
    title: "Student Development",
    bio: "Committed to student growth, quality instruction, and expanding meaningful educational opportunities.",
    photo: "/images/director-3.jpg",
    status: "active",
    createdAt: new Date().toISOString(),
  },
];

export default function ManagingDirectors() {
  const [directors, setDirectors] =
    useState<Director[]>(fallbackDirectors);

  const [imageErrors, setImageErrors] = useState<
    Record<string, boolean>
  >({});

  useEffect(() => {
    fetch("/api/admin/directors")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load directors");
        }

        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data.directors)) {
          const activeDirectors = data.directors
            .filter((director: Director) => director.status === "active")
            .slice(0, 3);

          if (activeDirectors.length > 0) {
            setDirectors(activeDirectors);
          }
        }
      })
      .catch((error) => {
        console.error("Error loading directors:", error);
      });
  }, []);

  const handleImageError = (id: string) => {
    setImageErrors((previous) => ({
      ...previous,
      [id]: true,
    }));
  };

  return (
    <section
      id="managing-directors"
      className="relative overflow-hidden border-b border-slate-200/80 bg-slate-50 py-20 sm:py-24 lg:py-32"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* =====================================================
            SECTION HEADER
        ====================================================== */}
        <div className="max-w-3xl">

          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-blue-600 sm:w-14" />

            <span className="font-body text-[10px] font-bold uppercase tracking-[0.25em] text-blue-700 sm:text-xs">
              Leadership &amp; Vision
            </span>
          </div>

          <h2 className="mt-6 max-w-3xl font-heading text-[clamp(2.3rem,5vw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-slate-950">
            The People Behind
            <br />
            <span className="text-blue-700">Our Vision.</span>
          </h2>

          <p className="mt-6 max-w-2xl border-l-2 border-blue-200 pl-5 font-body text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
            Our Managing Directors provide leadership and direction across
            academic development, student support, and the continued growth of
            SPNW Educational Palace.
          </p>
        </div>

        {/* =====================================================
            DIRECTORS
        ====================================================== */}
        <div className="mt-14 grid gap-8 md:grid-cols-3 lg:mt-16 lg:gap-10">

          {directors.map((director, index) => (
            <article
              key={director.id}
              className="group relative overflow-hidden border border-slate-200 bg-white transition-all duration-500 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_20px_50px_rgba(15,23,42,0.10)]"
            >

              {/* =================================================
                  PORTRAIT
              ================================================== */}
              <div className="relative aspect-[4/4.7] overflow-hidden bg-slate-900">

                {!imageErrors[director.id] && director.photo ? (
                  <img
                    src={director.photo}
                    alt={director.name}
                    onError={() => handleImageError(director.id)}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-slate-950">
                    <div className="text-center">

                      <div className="mx-auto flex h-20 w-20 items-center justify-center border border-blue-400/40">
                        <svg
                          className="h-9 w-9 text-blue-300"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.4"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M20 21a8 8 0 00-16 0"
                          />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                      </div>

                      <p className="mt-4 font-body text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
                        Leadership
                      </p>
                    </div>
                  </div>
                )}

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                {/* Number */}
                <div className="absolute left-5 top-5 flex h-9 w-9 items-center justify-center border border-white/40 bg-slate-950/30 backdrop-blur-sm">
                  <span className="font-body text-[10px] font-bold tracking-wider text-white">
                    0{index + 1}
                  </span>
                </div>

                {/* Title */}
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="font-body text-[9px] font-bold uppercase tracking-[0.2em] text-blue-300">
                    {director.title}
                  </p>

                  <h3 className="mt-1 font-heading text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                    {director.name}
                  </h3>
                </div>
              </div>

              {/* =================================================
                  INFORMATION
              ================================================== */}
              <div className="p-6 sm:p-7">

                <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
                  <p className="font-body text-[10px] font-bold uppercase tracking-[0.18em] text-blue-700">
                    {director.role}
                  </p>

                  <span className="h-2 w-2 shrink-0 bg-blue-600" />
                </div>

                <p className="mt-5 font-body text-sm leading-7 text-slate-500">
                  {director.bio}
                </p>

                <div className="mt-6 flex items-center gap-3 text-slate-400">
                  <span className="h-px w-8 bg-slate-300" />

                  <span className="font-body text-[9px] font-bold uppercase tracking-[0.2em]">
                    SPNW Educational Palace
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* =====================================================
            BOTTOM STATEMENT
        ====================================================== */}
        <div className="mt-14 border-t border-slate-200 pt-7 lg:mt-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

            <p className="font-heading text-sm font-bold text-slate-950">
              Leadership with purpose.
            </p>

            <p className="max-w-xl font-body text-xs leading-6 text-slate-500 sm:text-right">
              Building an environment where students can learn, develop
              practical skills, and move confidently toward their goals.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}
