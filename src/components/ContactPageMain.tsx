'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Home,
  ChevronRight,
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  Clock,
  User,
  Send,
  GraduationCap,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
  MessageSquare,
} from 'lucide-react';
import LocationSection from '@/components/contact/LocationSection';
import { academyData } from '@/data/academy';
import { enquiriesService } from '@/services';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const faqList = [
  {
    question: 'How can I enroll in a course?',
    answer: `You can enroll directly through our online "Enroll Now" button, submit an inquiry through our contact form, or visit our academy campus at ${academyData.location.fullAddress} Our admissions team will assist you with batch selection, schedule timings, and initial placement assessment.`,
  },
  {
    question: 'Which courses are available?',
    answer:
      'SPNW Educational Palace specializes in English Language fluency (Beginner to Advanced B2, IELTS preparation, spoken communication), Computer Science & IT (MS Office, Web Development, CIT, DIT), and Handwriting & Calligraphy studio classes.',
  },
  {
    question: 'How can I get information about course fees?',
    answer:
      'Course fees depend on the specific program, duration (4 weeks to 6 months), and shift selected. You can request a complete fee schedule by sending an inquiry through this form, calling us directly at 03361325672, or speaking with a counselor on WhatsApp.',
  },
  {
    question: 'Can I visit the academy before enrolling?',
    answer:
      'Yes, prospective students and parents are warmly welcome to visit our campus Monday through Saturday from 2:00 PM to 8:00 PM. You can tour our classrooms, inspect our modern computer lab, meet the faculty, and take a free counseling session.',
  },
  {
    question: 'How can I contact the academy for further information?',
    answer: `You can reach us by phone at 03361325672, email us at ${academyData.contact.email}, message our official WhatsApp counselor, or submit your query using the form on this page. We respond to all inquiries within 24 hours.`,
  },
];

export default function ContactPageMain() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Full name must be at least 3 characters.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address.';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Please select a subject.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please write your message or inquiry.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validateForm()) return;

    setIsSubmitting(true);

    const subjectLower = formData.subject.toLowerCase();
    const interest = subjectLower.includes('english')
      ? 'english'
      : subjectLower.includes('computer')
      ? 'computer'
      : subjectLower.includes('calligraphy') || subjectLower.includes('handwriting')
      ? 'calligraphy'
      : subjectLower.includes('admission')
      ? 'admissions'
      : 'general';

    try {
      const result = await enquiriesService.create({
        name: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        contact: formData.phone.trim() || formData.email.trim(),
        subject: formData.subject.trim(),
        interest,
        message: formData.message.trim(),
        source: 'contact',
      });
      setWhatsappUrl(result.directWhatsAppUrl || null);
      setIsSubmitted(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : 'Unable to submit your inquiry right now. Please try again or call us directly at 03361325672.';
      setSubmitError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full bg-[#F4F7FB] text-[#0B1F3A]">
      {/* =========================================================================
          SECTION 1: HERO SECTION & BREADCRUMB
          ========================================================================= */}
      <section className="relative bg-[#0B1F3A] text-white overflow-hidden pt-6 pb-14 sm:pb-16 lg:pt-8 lg:pb-20 border-b border-[#D4AF37]/20">
        {/* Subtle architectural accent lines */}
        <div className="absolute inset-0 academy-navy-grid opacity-15 pointer-events-none" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent pointer-events-none" />

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs sm:text-sm text-slate-300"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded px-1 py-0.5"
            >
              <Home className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
            <span className="text-[#D4AF37] font-medium" aria-current="page">
              Contact
            </span>
          </nav>

          {/* Hero Split Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Text Content */}
            <div className="lg:col-span-7 flex flex-col space-y-5 text-left items-start">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-6 h-0.5 bg-[#D4AF37] rounded-full" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                  GET IN TOUCH
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] xl:text-[3.1rem] font-bold tracking-[-0.015em] text-white leading-[1.15]">
                Let&apos;s Start Your{' '}
                <span className="text-[#D4AF37] block sm:inline">Learning Journey</span>
              </h1>

              <p className="text-[15px] sm:text-lg text-slate-200/90 max-w-xl leading-[1.65]">
                Have questions about our courses or admissions? Our team is here to help you find the right learning path and take the next step towards your future.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#contact-form"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold bg-[#D4AF37] hover:bg-[#E0BE4A] text-[#0B1F3A] shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Send an Inquiry</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 bg-white/5 border border-white/15 px-4 py-2.5 rounded-xl">
                  <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <span>Admissions Counseling &amp; Free Placement Tests Available</span>
                </div>
              </div>
            </div>

            {/* Right Column: Educational Hero Image */}
            <div className="lg:col-span-5 relative w-full">
              <div className="relative w-full aspect-[16/10] sm:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-[#D4AF37]/30 bg-[#08172C]">
                <Image
                  src="/images/hero/hero3.jpeg"
                  alt="SPNW Educational Palace students and staff celebrating student achievements"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/80 via-[#0B1F3A]/15 to-transparent pointer-events-none" />

                {/* Clean Institute Corner Tag */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 pointer-events-none select-none">
                  <div className="bg-[#0B1F3A]/90 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-[#D4AF37]/45 shadow-lg flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-white/10 p-0.5 border border-[#D4AF37]/50 flex items-center justify-center overflow-hidden shrink-0">
                      <Image
                        src="/images/hero/navbar%20logo.jpeg"
                        alt="SPNW Educational Palace Logo"
                        width={32}
                        height={32}
                        className="w-full h-full object-contain rounded-md"
                      />
                    </div>
                    <div>
                      <span className="block font-serif text-xs font-bold text-white leading-tight">
                        {academyData.name}
                      </span>
                      <span className="block text-[11px] text-[#D4AF37] font-medium leading-tight">
                        Learn • Grow • Succeed
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: FOUR CONTACT INFORMATION CARDS
          ========================================================================= */}
      <section aria-label="Contact information" className="py-12 sm:py-16 bg-[#F4F7FB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {/* Card 1: Visit Our Academy */}
            <article className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-[#D4AF37] hover:-translate-y-0.5 transition-all duration-200 p-6 flex flex-col justify-between h-full">
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#0B1F3A] text-[#D4AF37] flex items-center justify-center mb-5 shadow-xs">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-sans text-lg sm:text-xl font-bold text-[#0B1F3A] mb-2 leading-snug">
                  Visit Our Academy
                </h2>
                <address className="not-italic text-sm text-slate-600 leading-relaxed mb-5">
                  <a
                    href={academyData.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#8F5E06] underline decoration-slate-300 underline-offset-2 transition-colors"
                  >
                    {academyData.location.fullAddress}
                  </a>
                </address>
              </div>
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 mt-auto">
                <a
                  href={academyData.location.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get Directions to SPNW Educational Palace on Google Maps"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#8F5E06] transition-colors py-1"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#8F5E06]" aria-hidden="true" />
                </a>
                <a
                  href="#map-section"
                  className="text-xs font-semibold text-slate-500 hover:text-[#0B1F3A] underline underline-offset-4 transition-colors py-1"
                >
                  View Map
                </a>
              </div>
            </article>

            {/* Card 2: Call Us */}
            <article className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-[#D4AF37] hover:-translate-y-0.5 transition-all duration-200 p-6 flex flex-col justify-between h-full">
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#0B1F3A] text-[#D4AF37] flex items-center justify-center mb-5 shadow-xs">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-sans text-lg sm:text-xl font-bold text-[#0B1F3A] mb-2 leading-snug">
                  Call Us
                </h2>
                <a
                  href="tel:03361325672"
                  className="inline-block text-sm sm:text-base font-bold text-[#0B1F3A] hover:text-[#8F5E06] transition-colors leading-relaxed"
                >
                  03361325672
                </a>
                <p className="text-sm text-slate-600 leading-relaxed mt-1 mb-5">
                  Mon – Sat, 2:00 PM – 8:00 PM
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 mt-auto">
                <a
                  href="tel:03361325672"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#8F5E06] transition-colors py-1 group"
                >
                  <span>Call Now</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#8F5E06] group-hover:translate-x-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>

            {/* Card 3: Email Us */}
            <article className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-[#D4AF37] hover:-translate-y-0.5 transition-all duration-200 p-6 flex flex-col justify-between h-full">
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#0B1F3A] text-[#D4AF37] flex items-center justify-center mb-5 shadow-xs">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-sans text-lg sm:text-xl font-bold text-[#0B1F3A] mb-2 leading-snug">
                  Email Us
                </h2>
                <a
                  href={`mailto:${academyData.contact.email}`}
                  className="inline-block text-sm sm:text-base font-bold text-[#0B1F3A] hover:text-[#8F5E06] transition-colors leading-relaxed break-all"
                >
                  {academyData.contact.email}
                </a>
                <p className="text-sm text-slate-600 leading-relaxed mt-1 mb-5">
                  We reply within 24 hours
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 mt-auto">
                <a
                  href={`mailto:${academyData.contact.email}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#8F5E06] transition-colors py-1 group"
                >
                  <span>Send Email</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#8F5E06] group-hover:translate-x-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>

            {/* Card 4: Opening Hours */}
            <article className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-[#D4AF37] hover:-translate-y-0.5 transition-all duration-200 p-6 flex flex-col justify-between h-full">
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#0B1F3A] text-[#D4AF37] flex items-center justify-center mb-5 shadow-xs">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-sans text-lg sm:text-xl font-bold text-[#0B1F3A] mb-2 leading-snug">
                  Opening Hours
                </h2>
                <p className="text-sm font-semibold text-[#0B1F3A] leading-relaxed">
                  Monday – Saturday
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">2:00 PM – 8:00 PM</p>
                <p className="text-sm text-slate-500 leading-relaxed mt-1.5 mb-5">
                  Sunday: Closed
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 mt-auto">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B1F3A] py-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                  <span>Open for Walk-in Counseling</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: CONTACT FORM & PROMOTIONAL INSTITUTE PANEL
          ========================================================================= */}
      <section
        id="contact-form"
        className="py-14 sm:py-20 bg-white border-y border-slate-200/80 scroll-mt-20"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Contact Form (7 cols) */}
            <div className="lg:col-span-7 bg-[#F4F7FB]/60 rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-2.5">
                  <span className="w-6 h-0.5 bg-[#D4AF37] rounded-full" />
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#8F5E06]">
                    SEND US A MESSAGE
                  </span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-[-0.015em] text-[#0B1F3A] leading-[1.2] mb-2">
                  We&apos;re Here to Help
                </h2>

                <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed mb-7">
                  Tell us what you&apos;re looking for. Our team will get back to you as soon as possible.
                </p>

                {/* Success Banner */}
                {isSubmitted && (
                  <div
                    role="status"
                    className="mb-7 p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3.5"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-sm">
                      <p className="font-bold text-emerald-950">
                        Thank you! Your message has been sent.
                      </p>
                      <p className="mt-1 text-emerald-800 leading-relaxed">
                        Our admissions counselors at SPNW Educational Palace will review your inquiry and get in touch with you shortly.
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        {whatsappUrl && (
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                          >
                            <span>Continue on WhatsApp</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setIsSubmitted(false);
                            setWhatsappUrl(null);
                          }}
                          className="text-xs font-semibold text-emerald-800 underline underline-offset-2 hover:text-emerald-950 cursor-pointer py-1"
                        >
                          Send another inquiry
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Submission API Error Banner */}
                {submitError && (
                  <div
                    role="alert"
                    className="mb-7 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 flex items-start gap-3 text-sm"
                  >
                    <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* Form Fields */}
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
                        Full Name <span className="text-red-700">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <User className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          aria-invalid={!!errors.fullName}
                          aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="Enter your full name"
                          className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-[#0B1F3A] placeholder-slate-400 focus:outline-none transition-colors ${
                            errors.fullName
                              ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20'
                              : 'border-slate-300 bg-white focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25'
                          }`}
                        />
                      </div>
                      {errors.fullName && (
                        <p id="fullName-error" role="alert" className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
                        Email Address <span className="text-red-700">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Mail className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="Enter your email address"
                          className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-[#0B1F3A] placeholder-slate-400 focus:outline-none transition-colors ${
                            errors.email
                              ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20'
                              : 'border-slate-300 bg-white focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p id="email-error" role="alert" className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
                        Phone Number
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Phone className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="Enter your phone number"
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 bg-white text-sm text-[#0B1F3A] placeholder-slate-400 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
                        Subject <span className="text-red-700">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="subject"
                          name="subject"
                          required
                          aria-invalid={!!errors.subject}
                          aria-describedby={errors.subject ? 'subject-error' : undefined}
                          value={formData.subject}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 pr-10 rounded-xl border text-sm text-[#0B1F3A] bg-white appearance-none focus:outline-none transition-colors cursor-pointer ${
                            errors.subject
                              ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20'
                              : 'border-slate-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25'
                          }`}
                        >
                          <option value="">Select a subject</option>
                          <option value="Course Inquiry">Course Inquiry</option>
                          <option value="Admissions">Admissions</option>
                          <option value="Fee Information">Fee Information</option>
                          <option value="English Language Classes">English Language Classes</option>
                          <option value="Computer & IT Classes">Computer &amp; IT Classes</option>
                          <option value="Handwriting & Calligraphy">Handwriting &amp; Calligraphy</option>
                          <option value="Other">Other</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-500">
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        </div>
                      </div>
                      {errors.subject && (
                        <p id="subject-error" role="alert" className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.subject}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="message" className="block text-xs font-bold text-[#0B1F3A]">
                        Message <span className="text-red-700">*</span>
                      </label>
                      <span className="text-[11px] text-slate-500 font-mono">
                        {formData.message.length}/500
                      </span>
                    </div>
                    <div className="relative">
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        required
                        maxLength={500}
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Write your message here..."
                        className={`w-full p-4 rounded-xl border text-sm text-[#0B1F3A] placeholder-slate-400 focus:outline-none transition-colors resize-y ${
                          errors.message
                            ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20'
                            : 'border-slate-300 bg-white focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25'
                        }`}
                      />
                    </div>
                    {errors.message && (
                      <p id="message-error" role="alert" className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm bg-[#D4AF37] hover:bg-[#E0BE4A] active:scale-[0.99] text-[#0B1F3A] shadow-sm transition-all duration-200 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-[#0B1F3A]" aria-hidden="true" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-[#0B1F3A]" aria-hidden="true" />
                          <span>Send Message</span>
                          <ArrowRight className="w-4 h-4 text-[#0B1F3A]" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Right Column: Institute Promotional Panel (5 cols) */}
            <aside className="lg:col-span-5 flex flex-col bg-[#0B1F3A] text-white rounded-2xl overflow-hidden shadow-lg border border-[#D4AF37]/25">
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10] bg-[#08172C] shrink-0 overflow-hidden">
                <Image
                  src="/images/about/courses%20page%20image.jpeg"
                  alt="SPNW Educational Palace students and instructors"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-[center_30%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#0B1F3A]/20 to-transparent" />
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-white/10 border border-[#D4AF37]/45 flex items-center justify-center mb-4">
                    <GraduationCap className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />
                  </div>

                  <h3 className="font-serif text-2xl sm:text-[1.65rem] font-bold tracking-[-0.01em] text-white mb-3 leading-snug">
                    Your Future Starts Here
                  </h3>

                  <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed mb-6">
                    At SPNW Educational Palace, we help learners build knowledge, confidence and practical skills for a brighter future.
                  </p>

                  <div className="space-y-3 pt-4 border-t border-white/10 text-sm text-slate-200">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Walk-in counseling Monday – Saturday, 2:00 PM – 8:00 PM</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Direct guidance for English, Computer &amp; IT, and Calligraphy tracks</span>
                    </div>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="font-serif italic text-lg font-bold text-[#D4AF37] block">
                      We&apos;re here for you!
                    </span>
                    <span className="text-xs text-slate-300">Phase 1, Super Market, Hayatabad</span>
                  </div>

                  <a
                    href={academyData.contact.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/15 text-white border border-[#D4AF37]/40 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: GOOGLE MAPS & FREQUENTLY ASKED QUESTIONS
          ========================================================================= */}
      <section id="map-section" className="py-14 sm:py-20 bg-[#F4F7FB] scroll-mt-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Map & Location Details (6 cols) */}
            <div className="lg:col-span-6">
              <LocationSection />
            </div>

            {/* Right Column: Frequently Asked Questions Accordion (6 cols) */}
            <div className="lg:col-span-6 flex flex-col space-y-5">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-0.5 bg-[#D4AF37] rounded-full" />
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#8F5E06]">
                    ADMISSIONS &amp; HELP
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A] tracking-[-0.015em] leading-[1.2]">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-3">
                {faqList.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  const buttonId = `contact-faq-btn-${index}`;
                  const panelId = `contact-faq-panel-${index}`;
                  return (
                    <div
                      key={faq.question}
                      className={`bg-white rounded-2xl border shadow-xs overflow-hidden transition-colors duration-200 ${
                        isOpen ? 'border-[#D4AF37]' : 'border-slate-200/90 hover:border-slate-300'
                      }`}
                    >
                      <button
                        id={buttonId}
                        type="button"
                        onClick={() => toggleFaq(index)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4AF37]"
                      >
                        <span className="font-sans text-sm sm:text-base font-semibold text-[#0B1F3A] leading-snug">
                          {faq.question}
                        </span>
                        <span
                          className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            isOpen ? 'bg-[#FDF8E7] text-[#8F5E06]' : 'bg-[#F4F7FB] text-[#0B1F3A]'
                          }`}
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                      </button>

                      {isOpen && (
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 text-sm sm:text-[15px] text-slate-600 leading-relaxed border-t border-slate-100"
                        >
                          <p className="mt-3">{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
