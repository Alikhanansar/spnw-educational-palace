"use client";

import { useEffect, useState } from "react";
import { Instructor } from "@/lib/db";

const fallbackPhotoMap: Record<string, string> = {
  "inst-1": "/instructors  images/sami1.jpeg",
  "inst-2": "/instructors  images/Hasnain2.jpeg",
  "inst-3": "/instructors  images/Iqrar3.jpeg",
  "inst-4": "/instructors  images/Bakhtayar4.jpeg",
  "inst-5": "/instructors  images/Raiz5.jpeg",
  "inst-6": "/instructors  images/Asif6.jpeg",
  "inst-7": "/instructors  images/Hameed7.jpeg",
  "inst-8": "/instructors  images/Noor8.jpeg",
  "inst-9": "/instructors  images/Gulsher9.jpeg",
  "inst-10": "/instructors  images/tayyab10.jpeg",
  "inst-11": "/instructors  images/Shahid11.jpeg",
  "inst-12": "/images/director.jpg",
  "inst-13": "/images/faculty_physics.jpg",
  "inst-14": "/images/faculty_biology.jpg",
  "inst-15": "/images/classroom.jpg",
};

const fallbackInstructors: Instructor[] = [
  {
    id: "inst-1",
    name: "Instructor 1",
    role: "English Language Instructor",
    specialization: "Spoken English & Grammar",
    bio: "Focused on helping students develop fluent communication and strong English foundations.",
    photo: "/instructors  images/sami1.jpeg",
    initials: "EI",
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "inst-2",
    name: "Instructor 2",
    role: "English Language Instructor",
    specialization: "Programming & Practical IT",
    bio: "Focused on practical computer concepts, programming logic, and modern digital skills.",
    photo: "/instructors  images/Hasnain2.jpeg",
    initials: "CS",
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "inst-3",
    name: "Instructor 3",
    role: "English Language Instructor",
    specialization: "Vocabulary & Writing",
    bio: "Helps students strengthen vocabulary, writing ability, comprehension, and communication.",
    photo: "/instructors  images/Iqrar3.jpeg",
    initials: "EI",
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "inst-4",
    name: "Instructor 4",
    role: "English Language Instructor",
    specialization: "Word, Excel & PowerPoint",
    bio: "Provides practical training in essential office applications and workplace productivity.",
    photo: "/instructors  images/Bakhtayar4.jpeg",
    initials: "MS",
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "inst-5",
    name: "Instructor 5",
    role: "English Language Instructor",
    specialization: "Conversation & Pronunciation",
    bio: "Supports students in developing natural conversation skills and confident pronunciation.",
    photo: "/instructors  images/Raiz5.jpeg",
    initials: "EI",
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "inst-6",
    name: "Instructor 6",
    role: "English Language Instructor",
    specialization: "English Language Instructor",
    bio: "Introduces students to practical web development concepts and digital technologies.",
    photo: "/instructors  images/Asif6.jpeg",
    initials: "WD",
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "inst-7",
    name: "Instructor 7",
    role: "English Language Instructor",
    specialization: "Grammar & Speaking",
    bio: "Creates interactive language sessions focused on grammar, speaking, and confidence.",
    photo: "/instructors  images/Hameed7.jpeg",
    initials: "EI",
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "inst-8",
    name: "Instructor 8",
    role: "English Language Instructor",
    specialization: "English Language Instructor",
    bio: "Teaches essential computer concepts and practical digital skills for everyday use.",
    photo: "/instructors  images/Noor8.jpeg",
    initials: "CF",
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "inst-9",
    name: "Instructor 9",
    role: "English Language Instructor",
    specialization: "Reading & Comprehension",
    bio: "Helps learners improve reading comprehension, vocabulary, and overall language ability.",
    photo: "/instructors  images/Gulsher9.jpeg",
    initials: "EI",
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "inst-10",
    name: "Instructor 10",
    role: "English Language Instructor",
    specialization: "Programming Fundamentals",
    bio: "Guides students through programming fundamentals, problem solving, and logical thinking.",
    photo: "/instructors  images/tayyab10.jpeg",
    initials: "PF",
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "inst-11",
    name: "Instructor 11",
    role: "English Language Instructor",
    specialization: "Academic English",
    bio: "Supports students in developing academic English and effective written communication.",
    photo: "/instructors  images/Shahid11.jpeg",
    initials: "AE",
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "inst-12",
    name: "Instructor 12",
    role: "MS Office Instructor",
    specialization: "Office Productivity",
    bio: "Provides practical instruction in productivity tools used in academic and professional environments.",
    photo: "/images/director.jpg",
    initials: "OP",
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "inst-13",
    name: "Instructor 13",
    role: "English Language Instructor",
    specialization: "CEFR English",
    bio: "Guides learners through structured English development from foundational to advanced levels.",
    photo: "/images/faculty_physics.jpg",
    initials: "CE",
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "inst-14",
    name: "Instructor 14",
    role: "Computer Instructor",
    specialization: "Digital Skills",
    bio: "Focuses on practical digital literacy and useful computer skills for students.",
    photo: "/images/faculty_biology.jpg",
    initials: "DS",
    status: "active",
    createdAt: new Date().toISOString(),
  },
  {
    id: "inst-15",
    name: "Instructor 15",
    role: "Calligraphy Instructor",
    specialization: "Calligraphy & Creative Skills",
    bio: "Encourages creativity and develops students' calligraphy and practical artistic skills.",
    photo: "/images/classroom.jpg",
    initials: "CA",
    status: "active",
    createdAt: new Date().toISOString(),
  },
];

export default function Instructors() {
  const [instructors, setInstructors] =
    useState<Instructor[]>(fallbackInstructors);

  useEffect(() => {
    fetch("/api/admin/instructors")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load instructors");
        }

        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data.instructors)) {
          const activeInstructors = data.instructors
            .filter(
              (instructor: Instructor) =>
                instructor.status === "active"
            )
            .slice(0, 15);

          if (activeInstructors.length > 0) {
            setInstructors(activeInstructors);
          }
        }
      })
      .catch((error) => {
        console.error("Error loading instructors:", error);
      });
  }, []);

  return (
    <section
      id="instructors"
      className="relative overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC] py-20 sm:py-24 lg:py-32"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* =====================================================
            SECTION HEADER
        ====================================================== */}

        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-blue-600 sm:w-14" />

            <span className="font-body text-[10px] font-bold uppercase tracking-[0.25em] text-blue-700 sm:text-xs">
              Our Faculty
            </span>
          </div>

          <h2 className="mt-6 font-heading text-[clamp(2.3rem,5vw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-slate-950">
            Meet Our
            <br />
            <span className="text-blue-700">Instructors.</span>
          </h2>

          <p className="mt-6 max-w-2xl border-l-2 border-blue-200 pl-5 font-body text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
            Our faculty brings together dedicated educators and practical
            instructors who support students across English language,
            computer science, MS Office, and creative skills.
          </p>
        </div>

        {/* =====================================================
            FACULTY COUNT
        ====================================================== */}

        <div className="mt-10 flex items-center gap-4 border-y border-slate-200 py-5">
          <span className="font-heading text-3xl font-extrabold tracking-tight text-blue-700">
            {instructors.length}
          </span>

          <div>
            <p className="font-heading text-sm font-bold text-slate-950">
              Faculty Members
            </p>

            <p className="font-body text-xs text-slate-500">
              Dedicated to student learning and development
            </p>
          </div>
        </div>

        {/* =====================================================
            INSTRUCTOR GRID
        ====================================================== */}

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {instructors.map((instructor, index) => (
            <article
              key={instructor.id}
              className="group flex flex-col overflow-hidden border border-slate-200 bg-white transition-all duration-500 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(15,23,42,0.10)]"
            >

              {/* =================================================
                  IMAGE
              ================================================== */}

              <div className="relative aspect-[4/4.4] overflow-hidden bg-slate-900">

                <img
                  src={instructor.photo || fallbackPhotoMap[instructor.id] || "/images/classroom.jpg"}
                  alt={instructor.name}
                  onError={(e) => {
                    const fallback = fallbackPhotoMap[instructor.id] || "/images/classroom.jpg";
                    if (e.currentTarget.src !== fallback) {
                      e.currentTarget.src = fallback;
                    }
                  }}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />

                {/* Number */}
                <div className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center border border-white/40 bg-slate-950/30 backdrop-blur-sm">
                  <span className="font-body text-[9px] font-bold tracking-wider text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Specialization */}
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-body text-[9px] font-bold uppercase leading-4 tracking-[0.15em] text-blue-300">
                    {instructor.specialization}
                  </p>
                </div>
              </div>

              {/* =================================================
                  DETAILS
              ================================================== */}

              <div className="flex flex-1 flex-col p-5">

                <h3 className="font-heading text-base font-extrabold tracking-tight text-slate-950">
                  {instructor.name}
                </h3>

                <p className="mt-1 font-body text-[10px] font-bold uppercase tracking-[0.1em] text-blue-700">
                  {instructor.role}
                </p>

                <p className="mt-4 font-body text-xs leading-6 text-slate-500">
                  {instructor.bio}
                </p>

                <div className="mt-auto pt-5">
                  <div className="flex items-center gap-2 border-t border-slate-100 pt-4">
                    <span className="h-px w-5 bg-blue-600" />

                    <a
                      href={`https://wa.me/923361325672?text=${encodeURIComponent(
                        `Salam, I would like to inquire about class schedules with ${instructor.name} (${instructor.role} - ${instructor.specialization}) at SPNW Educational Palace.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-[9px] font-bold uppercase tracking-[0.12em] text-slate-600 transition-colors duration-300 hover:text-blue-700"
                    >
                      Class Information
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* =====================================================
            BOTTOM
        ====================================================== */}

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-200 pt-7 sm:flex-row sm:items-center sm:justify-between">

          <p className="font-heading text-sm font-bold text-slate-950">
            Learn from dedicated instructors.
          </p>

          <a
            href={`https://wa.me/923361325672?text=${encodeURIComponent(
              "Salam, I would like to ask about available classes and instructor schedules at SPNW Educational Palace."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-body text-xs font-bold uppercase tracking-[0.15em] text-blue-700 transition-colors duration-300 hover:text-blue-900"
          >
            Ask About Classes

            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 12h14"
              />

              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m13 6 6 6-6 6"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
