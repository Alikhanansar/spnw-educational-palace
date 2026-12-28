'use client';

import { Suspense } from 'react';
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
      <h3 className="text-sm font-semibold uppercase tracking-wider text-white flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#F5B83D]" />
        Contact Information
      </h3>
      <div className="space-y-3.5 text-xs sm:text-sm text-slate-300">
        <div className="flex items-center gap-3 text-slate-400">
          <Phone className="w-4 h-4 text-[#F5B83D] shrink-0" aria-hidden="true" />
          <a href={`tel:${academyData.contact.phonePrimary}`} className="hover:text-white transition-colors">
            {academyData.contact.phonePrimary}
          </a>
        </div>
        <div className="flex items-center gap-3 text-slate-400">
          <MessageCircle className="w-4 h-4 text-[#F5B83D] shrink-0" aria-hidden="true" />
          <a href={academyData.contact.whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            WhatsApp: {academyData.contact.whatsapp}
          </a>
        </div>
        <div className="flex items-center gap-3 text-slate-400">
          <Mail className="w-4 h-4 text-[#F5B83D] shrink-0" aria-hidden="true" />
          <a href={`mailto:${academyData.contact.email}`} className="hover:text-white transition-colors break-all">
            {academyData.contact.email}
          </a>
        </div>
        <div className="flex items-start gap-3 text-slate-400">
          <Clock className="w-4 h-4 text-[#F5B83D] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{academyData.timings.weekday}</span>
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
        <>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#F5B83D]" />
            Campus Location
          </h3>

          <div className="rounded-2xl bg-[#082746]/65 border border-[#F5B83D]/25 p-3.5 space-y-2.5">
            <div>
              <p className="font-serif font-bold text-white text-sm leading-snug">
                {academyData.name}
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F5B83D] mt-0.5">
                Campus Address:
              </p>
            </div>

            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#F5B83D] shrink-0 mt-0.5" aria-hidden="true" />
              <address className="not-italic text-xs leading-relaxed text-slate-200 break-words">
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
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC957]"
            >
              <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Find Us on Google Maps</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </>
      )}

      <ContactInformationBlock />
    </>
  );
}

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer
      className="bg-[#041426] text-slate-300 border-t border-[#082746] relative overflow-hidden"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">Footer</h2>

      {/* Subtle background glow */}
      <div className="hidden lg:block absolute top-0 right-1/4 w-96 h-96 bg-[#F5B83D]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="hidden lg:block absolute bottom-0 left-10 w-96 h-96 bg-[#082746]/40 rounded-full blur-3xl pointer-events-none" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#082746]">
          {/* Col 1: Brand & Mission (4 cols) */}
          <div className="lg:col-span-4 flex flex-col space-y-5">
            <Link href="/" className="flex items-center gap-3.5 group inline-flex w-fit">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 p-0.5 border border-[#F5B83D]/60 shadow-md overflow-hidden shrink-0">
                <Image
                  src="/images/home/navbar-logo.webp"
                  alt="SPNW Educational Palace Logo"
                  width={48}
                  height={48}
                  unoptimized
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold text-white tracking-tight">
                  SPNW <span className="text-[#F5B83D]">Educational Palace</span>
                </span>
                <span className="text-[11px] font-medium tracking-wider text-slate-400">
                  Learn • Grow • Succeed
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed">
              SPNW Educational Palace is an educational institution established in May 2003 in Hayatabad, Peshawar. We provide English language education, computer and information technology training, and practical skills development through dedicated teaching and a supportive learning environment.
            </p>

            <div className="pt-2 flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 text-xs text-[#FFC957] bg-[#082746]/80 border border-[#F5B83D]/30 px-3 py-1.5 rounded-lg w-fit">
                <ShieldCheck className="w-4 h-4 text-[#F5B83D]" />
                <span>Learn • Grow • Succeed</span>
              </div>

              <ul className="flex flex-wrap items-center gap-2.5" aria-label="Social media">
                {socialMediaLinks.map(({ name, href, ariaLabel, icon: Icon }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={ariaLabel}
                      title={name}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#082746]/80 border border-[#F5B83D]/30 text-[#F5B83D] hover:bg-[#F5B83D] hover:text-[#061D35] hover:border-[#F5B83D] hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC957] focus-visible:ring-offset-2 focus-visible:ring-offset-[#041426]"
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 flex flex-col space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F5B83D]" />
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerQuickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-[#F5B83D] transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all text-[#F5B83D]" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Disciplines (3 cols) */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F5B83D]" />
              Disciplines
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/courses/english#section-english-language" className="text-slate-400 hover:text-[#F5B83D] transition-colors">
                  English Language Education
                </Link>
              </li>
              <li>
                <Link href="/courses/computer#section-computer-it" className="text-slate-400 hover:text-[#F5B83D] transition-colors">
                  Computer Science &amp; IT
                </Link>
              </li>
              <li>
                <Link href="/courses/computer#section-graphic-designing" className="text-slate-400 hover:text-[#F5B83D] transition-colors">
                  Graphic Designing &amp; Multimedia
                </Link>
              </li>
              <li>
                <Link href="/courses/computer#section-web-development" className="text-slate-400 hover:text-[#F5B83D] transition-colors">
                  Web Development &amp; Programming
                </Link>
              </li>
              <li>
                <Link href="/courses/computer#section-digital-skills" className="text-slate-400 hover:text-[#F5B83D] transition-colors">
                  Digital Skills &amp; Freelancing
                </Link>
              </li>
              <li>
                <Link href="/courses/tuition#section-calligraphy-handwriting" className="text-slate-400 hover:text-[#F5B83D] transition-colors">
                  Handwriting &amp; Calligraphy
                </Link>
              </li>
              <li>
                <Link href="/courses/english#section-examination-preparation" className="text-slate-400 hover:text-[#F5B83D] transition-colors">
                  IELTS, PTE &amp; English Proficiency Preparation
                </Link>
              </li>
              <li>
                <Link href="/courses/tuition#section-tuition-classes" className="text-slate-400 hover:text-[#F5B83D] transition-colors">
                  Tuition &amp; Academic Learning
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Campus location (only on /about and /contact) and contact information */}
          <div className="lg:col-span-3 flex flex-col space-y-4 min-w-0">
            <Suspense fallback={<ContactInformationBlock />}>
              <FooterLocationAndContact />
            </Suspense>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Socials */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {currentYear} {academyData.name}. All rights reserved.</p>

          <div className="flex items-center gap-4">
            {footerLegalLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="hover:text-slate-300 transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/admin/login"
              className="hover:text-[#F5B83D] transition-colors"
            >
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
