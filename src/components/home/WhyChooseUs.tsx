import React from 'react';

interface StrengthItem {
  number: string;
  title: string;
  description: React.ReactNode;
}

const strengths: StrengthItem[] = [
  {
    number: '01',
    title: 'Established Since 2003',
    description:
      'Over two decades of educational experience and commitment to learners in Hayatabad, Peshawar.',
  },
  {
    number: '02',
    title: 'Structured English Learning',
    description:
      'Progressive English language learning pathways, from beginner levels to advanced proficiency, alongside internationally recognized English test preparation.',
  },
  {
    number: '03',
    title: 'Practical Computer & Digital Skills',
    description:
      'Practical learning opportunities in computer education, IT, digital skills, freelancing, and other career-relevant areas.',
  },
  {
    number: '04',
    title: 'Flexible Learning Opportunities',
    description: (
      <>
        Evening classes available from{' '}
        <strong className="font-semibold text-[#061D35]">2:00 PM to 8:00 PM</strong>, providing
        learners with a convenient study schedule.
      </>
    ),
  },
  {
    number: '05',
    title: 'Assessment & Student Support',
    description:
      'A learning environment focused on evaluating progress, supporting learners, and helping students improve their skills.',
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose"
      className="py-14 sm:py-20 lg:py-24 bg-[#FFFFFF] text-[#061D35] font-sans border-y border-slate-200/70"
      aria-labelledby="why-choose-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-start">
          {/* Left Editorial Introduction Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2.5 mb-3.5">
              <span className="w-6 h-[2px] bg-[#F5B83D]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#8F5E06]">
                Why Choose SPNW?
              </span>
            </div>

            <h2
              id="why-choose-heading"
              className="font-sans text-2xl sm:text-3xl lg:text-[2.5rem] font-bold tracking-[-0.015em] text-[#061D35] leading-[1.18]"
            >
              A Trusted Foundation for Purposeful Learning
            </h2>

            <p className="mt-4 text-[15px] sm:text-base text-[#475569] leading-[1.7] max-w-xl">
              At SPNW Educational Palace, structured instruction, practical skill development, and
              attentive learner support come together in a focused academic setting.
            </p>

            <div
              className="mt-6 h-[3px] w-16 rounded-full bg-[#F5B83D]"
              aria-hidden="true"
            />
          </div>

          {/* Right Numbered Strengths List */}
          <div className="lg:col-span-7">
            <ol className="divide-y divide-slate-200/90 border-y border-slate-200/90">
              {strengths.map((item) => (
                <li
                  key={item.number}
                  className="group flex items-start gap-4 sm:gap-6 py-5 sm:py-6 px-2 sm:px-4 rounded-lg hover:bg-[#F5F8FC] transition-colors duration-200 motion-reduce:transition-none"
                >
                  <div className="w-9 sm:w-11 shrink-0 pt-0.5 flex flex-col items-start">
                    <span
                      className="font-sans text-lg sm:text-xl font-bold tabular-nums tracking-tight text-[#8F5E06] leading-none"
                      aria-hidden="true"
                    >
                      {item.number}
                    </span>
                    <span
                      className="mt-2 block h-[2px] w-5 bg-[#F5B83D] group-hover:w-7 transition-[width] duration-200 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-sans text-base sm:text-lg font-bold tracking-[-0.01em] text-[#061D35] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] sm:text-[15px] text-[#475569] leading-[1.65]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
