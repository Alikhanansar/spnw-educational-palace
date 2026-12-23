import React from 'react';
import AnimatedCounter from '@/components/animations/AnimatedCounter';
import { academyData } from '@/data/academy';
import {
  eightMainProgrammeAreas,
  englishProgrammesData,
  internationalExamsData,
  computerEducationData,
  graphicDesigningData,
  webDevelopmentData,
  digitalSkillsData,
  calligraphySectionData,
} from '@/data/spnwOfficialCoursesData';
import {
  teachersPageLeadershipList,
  maleFacultyList,
  femaleFacultyList,
} from '@/data/teachersData';

// Verified catalog total across the 7 itemized course & exam track collections
// (Tuition Classes is counted in Main Programme Areas as a personalized coaching track)
const totalVerifiedCourses =
  englishProgrammesData.categories.reduce((acc, cat) => acc + cat.courses.length, 0) +
  internationalExamsData.exams.length +
  computerEducationData.basicComputer.courses.length +
  computerEducationData.msOffice.courses.length +
  computerEducationData.itDiplomas.courses.length +
  graphicDesigningData.courses.length +
  webDevelopmentData.courses.length +
  digitalSkillsData.courses.length +
  calligraphySectionData.courses.length;

function isVerifiedNamedProfile(profile: { name: string; specialties?: string }): boolean {
  const normalizedName = profile.name.trim().toLowerCase();
  const normalizedSpecialties = (profile.specialties || '').trim().toLowerCase();
  return (
    normalizedName.length > 0 &&
    !normalizedName.startsWith('new faculty member') &&
    normalizedSpecialties !== 'profile details pending'
  );
}

const leadershipNames = new Set(
  teachersPageLeadershipList.map((leader) => leader.name.trim().toLowerCase())
);

const verifiedMaleFacultyCount = maleFacultyList.filter(
  (member) =>
    isVerifiedNamedProfile(member) && !leadershipNames.has(member.name.trim().toLowerCase())
).length;

const verifiedFemaleFacultyCount = femaleFacultyList.filter(
  (member) =>
    isVerifiedNamedProfile(member) && !leadershipNames.has(member.name.trim().toLowerCase())
).length;

// 5 senior leadership + 20 male faculty + 6 female faculty = 31 verified real named profiles
const totalLeadershipAndFaculty =
  teachersPageLeadershipList.length + verifiedMaleFacultyCount + verifiedFemaleFacultyCount;

const stats = [
  {
    value: academyData.established,
    isNumericCounter: false,
    label: 'Established in Hayatabad',
  },
  {
    value: String(eightMainProgrammeAreas.length),
    isNumericCounter: true,
    label: 'Main Programme Areas',
  },
  {
    value: String(totalVerifiedCourses),
    isNumericCounter: true,
    label: 'Courses & Exam Tracks',
  },
  {
    value: String(totalLeadershipAndFaculty),
    isNumericCounter: true,
    label: 'Leadership & Faculty',
  },
];

export default function Statistics() {
  return (
    <section
      id="institute-statistics"
      className="relative bg-[#061D35] border-y border-white/10 py-10 sm:py-12 lg:py-14 text-white z-20"
      aria-labelledby="statistics-heading"
    >
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#F5B83D]/45 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="statistics-heading" className="sr-only">
          Verified Institute Statistics
        </h2>

        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-4 sm:gap-x-8 lg:gap-0 lg:divide-x lg:divide-white/15">
          {stats.map((stat) => (
            <li
              key={stat.label}
              className="flex flex-col items-center justify-start text-center px-2 sm:px-4 lg:px-6 py-1"
            >
              <span
                className="w-7 h-[2px] rounded-full bg-[#F5B83D] mb-3.5"
                aria-hidden="true"
              />

              <span className="font-sans text-2xl sm:text-3xl lg:text-[2.15rem] xl:text-[2.35rem] font-bold text-white tracking-tight leading-none whitespace-nowrap">
                {stat.isNumericCounter ? (
                  <AnimatedCounter value={stat.value} duration={1200} />
                ) : (
                  stat.value
                )}
              </span>

              <span className="mt-2.5 text-[13px] sm:text-sm text-slate-300 font-medium leading-snug max-w-[18ch]">
                {stat.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
