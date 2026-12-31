'use client';

import { Suspense, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  Navigation,
  MessageCircle,
} from 'lucide-react';
import { FaFacebookF, FaInstagram, FaYoutube, FaTiktok } from 'react-icons/fa6';
import { academyData } from '@/data/academy';
import { footerQuickLinks, footerLegalLinks } from '@/data/navigation';
import { SOCIAL_LINKS } from '@/lib/constants';

const subscribeNoop = () => () => {};
const getClientYear = () => new Date().getFullYear();
// Next.js 16 Cache Components disallows calling new Date() during prerender;
// keep the static shell deterministic and hydrate to the live client year.
const getServerYear = () => 2026;

const FOOTER_ADDRESS = 'Phase 1, Super Market, Hayatabad, Peshawar';

const socialMediaLinks = [
  {
    name: 'Facebook',
    href: SOCIAL_LINKS.facebook,
    ariaLabel: 'SPNW Educational Palace on Facebook',
    icon: FaFacebookF,
  },
  {
    name: 'Instagram',
    href: SOCIAL_LINKS.instagram,
    ariaLabel: 'SPNW Educational Palace on Instagram',
    icon: FaInstagram,
  },
  {
    name: 'YouTube',
    href: SOCIAL_LINKS.youtube,
    ariaLabel: 'SPNW Educational Palace on YouTube',
    icon: FaYoutube,
  },
  {
    name: 'TikTok',
    href: SOCIAL_LINKS.tiktok,
    ariaLabel: 'SPNW Educational Palace on TikTok',
    icon: FaTiktok,
  },
];

function ContactInformationBlock() {
  return (
    <>
      <h3 className="text-sm lg:text-xs font-semibold uppercase tracking-normal sm:tracking-wider text-white flex items-center gap-1.5 sm:gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#F5B83D] shrink-0" />
        Contact Information
      </h3>
      <div className="space-y-1.5 lg:space-y-2 text-sm lg:text-[13px] text-slate-300">
        <div className="flex items-start gap-2.5 text-slate-400">
          <MapPin className="w-4 h-4 lg:w-3.5 lg:h-3.5 text-[#F5B83D] shrink-0 mt-1 lg:mt-0.5" aria-hidden="true" />
          <address className="not-italic min-w-0 break-words leading-snug">
            <a
              href={academyData.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors inline-block py-0.5"
            >
              {FOOTER_ADDRESS}
            </a>
          </address>
        </div>
        <div className="flex items-center gap-2.5 text-slate-400">
          <Phone className="w-4 h-4 lg:w-3.5 lg:h-3.5 text-[#F5B83D] shrink-0" aria-hidden="true" />
          <a
            href={`tel:${academyData.contact.phonePrimary}`}
            className="hover:text-white transition-colors inline-flex items-center min-h-[36px] lg:min-h-0"
          >
            {academyData.contact.phonePrimary}
          </a>
        </div>
        <div className="flex items-center gap-2.5 text-slate-400">
          <MessageCircle className="w-4 h-4 lg:w-3.5 lg:h-3.5 text-[#F5B83D] shrink-0" aria-hidden="true" />
          <a
            href={academyData.contact.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors inline-flex items-center min-h-[36px] lg:min-h-0"
          >
            WhatsApp: {academyData.contact.whatsapp}
          </a>
        </div>
        <div className="flex items-center gap-2.5 text-slate-400">
          <Mail className="w-4 h-4 lg:w-3.5 lg:h-3.5 text-[#F5B83D] shrink-0" aria-hidden="true" />
          <a
            href={`mailto:${academyData.contact.email}`}
            className="hover:text-white transition-colors break-all inline-flex items-center min-h-[36px] lg:min-h-0"
          >
            {academyData.contact.email}
          </a>
        </div>
        <div className="flex items-start gap-2.5 text-slate-400 pt-0.5">
          <Clock className="w-4 h-4 lg:w-3.5 lg:h-3.5 text-[#F5B83D] shrink-0 mt-0.5" aria-hidden="true" />
          <span className="leading-snug">{academyData.timings.weekday}</span>
        </div>
      </div>
    </>
  );
}

function FooterLocationAndContact() {
  const pathname = usePathname();
  const normalizedPath = pathname ? pathname.replace(/\/+$/, '') || '/' : '/';
  const showCampusLocation = normalizedPath === '/about' || normalizedPath === '/contact';

  return (
    <>
      {showCampusLocation && (
        <div className="space-y-2.5 mb-2">
          <h3 className="text-sm lg:text-xs font-semibold uppercase tracking-wider text-white flex items-center gap-2">
            <span className="w-2 h-2 lg:w-1.5 lg:h-1.5 rounded-full bg-[#F5B83D] shrink-0" />
            Campus Location
          </h3>

          <div className="rounded-xl bg-[#082746]/65 border border-[#F5B83D]/25 p-3 space-y-2">
            <div>
              <p className="font-serif font-bold text-white text-sm leading-snug">
                {academyData.name}
              </p>
              <p className="text-sm lg:text-xs font-semibold uppercase tracking-wider text-[#F5B83D] mt-0.5">
                Campus Address:
              </p>
            </div>

            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 lg:w-3.5 lg:h-3.5 text-[#F5B83D] shrink-0 mt-0.5" aria-hidden="true" />
              <address className="not-italic text-sm lg:text-xs leading-relaxed text-slate-200 break-words">
                <a
                  href={academyData.location.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFC957] underline decoration-white/30 underline-offset-2 transition-colors"
                >
                  {academyData.location.fullAddress}
                </a>
              </address>
            </div>

            <a
              href={academyData.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Find SPNW Educational Palace on Google Maps"
              className="inline-flex items-center gap-1.5 px-3 py-2 lg:py-1.5 rounded-lg text-sm lg:text-xs font-semibold bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC957]"
            >
              <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Find Us on Google Maps</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      <ContactInformationBlock />
    </>
  );
}

const disciplineLinks = [
  {
    href: '/courses/english#section-english-language',
    label: 'English Language Education',
  },
  {
    href: '/courses/computer#section-computer-it',
    label: 'Computer Science & IT',
  },
  {
    href: '/courses/computer#section-graphic-designing',
    label: 'Graphic Designing & Multimedia',
  },
  {
    href: '/courses/computer#section-web-development',
    label: 'Web Development & Programming',
  },
  {
    href: '/courses/computer#section-digital-skills',
    label: 'Digital Skills & Freelancing',
  },
  {
    href: '/courses/tuition#section-calligraphy-handwriting',
    label: 'Handwriting & Calligraphy',
  },
  {
    href: '/courses/english#section-examination-preparation',
    label: 'IELTS, PTE & English Proficiency Preparation',
  },
  {
    href: '/courses/tuition#section-tuition-classes',
    label: 'Tuition & Academic Learning',
  },
];

export default function Footer() {
  const currentYear = useSyncExternalStore(subscribeNoop, getClientYear, getServerYear);

  return (
    <footer
      className="bg-[#041426] text-slate-300 border-t border-[#082746] relative overflow-hidden"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>

      {/* Subtle background glow */}
      <div className="hidden lg:block absolute top-0 right-1/4 w-80 h-80 bg-[#F5B83D]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="hidden lg:block absolute bottom-0 left-10 w-80 h-80 bg-[#082746]/40 rounded-full blur-3xl pointer-events-none" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-36 sm:pb-40 lg:pt-10 lg:pb-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-5 gap-y-6 lg:gap-x-8 lg:gap-y-0 pb-6 lg:pb-8 border-b border-[#082746]">
          {/* Col 1: Brand & Mission (Full width on mobile/tablet, 4 cols on lg) */}
          <div className="col-span-2 lg:col-span-4 flex flex-col space-y-3 lg:space-y-3.5 min-w-0">
            <Link href="/" className="flex items-center gap-3 group w-fit max-w-full">
              <div className="flex items-center justify-center w-10 h-10 lg:w-10 lg:h-10 rounded-xl bg-white/10 p-0.5 border border-[#F5B83D]/60 shadow-md overflow-hidden shrink-0">
                <Image
                  src="/images/home/navbar-logo.webp"
                  alt="SPNW Educational Palace Logo"
                  width={40}
                  height={40}
                  unoptimized
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-serif text-base font-bold text-white tracking-tight leading-tight">
                  SPNW <span className="text-[#F5B83D]">Educational Palace</span>
                </span>
                <span className="text-sm lg:text-xs font-medium tracking-wider text-slate-400 leading-tight mt-0.5">
                  Learn • Grow • Succeed
                </span>
              </div>
            </Link>

            <p className="text-sm lg:text-[13px] text-slate-400 leading-relaxed max-w-md">
              Established in May 2003 in Hayatabad, Peshawar — offering English language, computer
              &amp; IT training, and practical skills education.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
              <div className="inline-flex items-center gap-1.5 text-sm lg:text-xs text-[#FFC957] bg-[#082746]/80 border border-[#F5B83D]/30 px-2.5 py-1 rounded-lg w-fit">
                <ShieldCheck className="w-4 h-4 lg:w-3.5 lg:h-3.5 text-[#F5B83D] shrink-0" />
                <span>Learn • Grow • Succeed</span>
              </div>

              <ul className="flex flex-wrap items-center gap-2" aria-label="Social media">
                {socialMediaLinks.map(({ name, href, ariaLabel, icon: Icon }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={ariaLabel}
                      title={name}
                      className="inline-flex items-center justify-center w-10 h-10 lg:w-8 lg:h-8 rounded-lg bg-[#082746]/80 border border-[#F5B83D]/30 text-[#F5B83D] hover:bg-[#F5B83D] hover:text-[#061D35] hover:border-[#F5B83D] hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC957] focus-visible:ring-offset-2 focus-visible:ring-offset-[#041426]"
                    >
                      <Icon className="w-4 h-4 lg:w-3.5 lg:h-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 2: Quick Links (Left half on mobile/tablet, 2 cols on lg) */}
          <div className="col-span-1 lg:col-span-2 flex flex-col space-y-2.5 min-w-0">
            <h3 className="text-sm lg:text-xs font-semibold uppercase tracking-normal sm:tracking-wider text-white flex items-center gap-1.5 sm:gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5B83D] shrink-0" />
              <span>Quick Navigation</span>
            </h3>
            <ul className="space-y-0.5 lg:space-y-1.5 text-sm lg:text-[13px]">
              {footerQuickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-[#F5B83D] transition-colors inline-flex items-center gap-1 py-1.5 lg:py-0.5 leading-snug break-words group"
                  >
                    <ArrowUpRight className="hidden lg:inline-block w-3 h-3 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all text-[#F5B83D] shrink-0" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Disciplines (Right half on mobile/tablet, 3 cols on lg) */}
          <div className="col-span-1 lg:col-span-3 flex flex-col space-y-2.5 min-w-0">
            <h3 className="text-sm lg:text-xs font-semibold uppercase tracking-normal sm:tracking-wider text-white flex items-center gap-1.5 sm:gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5B83D] shrink-0" />
              <span>Disciplines</span>
            </h3>
            <ul className="space-y-0.5 lg:space-y-1.5 text-sm lg:text-[13px]">
              {disciplineLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-[#F5B83D] transition-colors inline-block py-1.5 lg:py-0.5 leading-snug break-words"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Information (Full width on mobile/tablet, 3 cols on lg) */}
          <div className="col-span-2 lg:col-span-3 flex flex-col space-y-2.5 min-w-0">
            <Suspense fallback={<ContactInformationBlock />}>
              <FooterLocationAndContact />
            </Suspense>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal Links */}
        <div className="pt-5 lg:pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-4 text-sm lg:text-xs text-slate-400">
          <p>
            &copy; {currentYear} {academyData.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {footerLegalLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="hover:text-slate-300 transition-colors inline-flex items-center min-h-[36px] lg:min-h-0"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/admin/login"
              className="hover:text-[#F5B83D] transition-colors inline-flex items-center min-h-[36px] lg:min-h-0"
            >
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
