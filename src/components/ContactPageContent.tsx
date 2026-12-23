'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  BookOpen,
  Laptop,
  HelpCircle,
  ChevronDown,
  Sparkles,
  Phone,
  Clock,
  ExternalLink,
  Loader2
} from 'lucide-react';
import { academyData } from '@/data/academy';
import { enquiriesService } from '@/services';

type InterestType = 'english' | 'computer' | 'general';

interface FormState {
  name: string;
  contact: string;
  interest: InterestType;
  message: string;
}

interface FormErrors {
  name?: string;
  contact?: string;
  message?: string;
}

export default function ContactPageContent() {
  const searchParams = useSearchParams();

  // Read initial interest from query parameter if present
  const initialParam = searchParams.get('interest')?.toLowerCase();
  const defaultInterest: InterestType =
    initialParam === 'english'
      ? 'english'
      : initialParam === 'computer'
      ? 'computer'
      : 'general';

  const [formData, setFormData] = useState<FormState>({
    name: '',
    contact: '',
    interest: defaultInterest,
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [directWhatsAppUrl, setDirectWhatsAppUrl] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  // Sync if query param changes
  const [prevInitialParam, setPrevInitialParam] = useState(initialParam);
  if (initialParam !== prevInitialParam) {
    setPrevInitialParam(initialParam);
    if (initialParam === 'english' || initialParam === 'computer' || initialParam === 'general') {
      setFormData((prev) => ({ ...prev, interest: initialParam }));
    }
  }

  // Form field change handler
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear specific error on change
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (apiError) setApiError(null);
  };

  // Validate inputs
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your full name.';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    }

    if (!formData.contact.trim()) {
      newErrors.contact = 'Please provide a valid phone number or email address.';
    } else if (formData.contact.trim().length < 5) {
      newErrors.contact = 'Please enter a complete phone number or email.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please share your questions or course inquiry.';
    } else if (formData.message.trim().length < 5) {
      newErrors.message = 'Message must be at least 5 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setApiError(null);

    try {
      const backendData = await enquiriesService.create({
        name: formData.name.trim(),
        contact: formData.contact.trim(),
        phone: formData.contact.includes('@') ? undefined : formData.contact.trim(),
        email: formData.contact.includes('@') ? formData.contact.trim() : undefined,
        interest: formData.interest,
        message: formData.message.trim(),
        source: 'contact',
      });

      setSubmitSuccess(
        `Thank you, ${formData.name}! Your inquiry has been registered with SPNW admissions.`
      );
      setDirectWhatsAppUrl(backendData.directWhatsAppUrl || null);

      setFormData({
        name: '',
        contact: '',
        interest: formData.interest,
        message: '',
      });
    } catch {
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Failed to submit inquiry.');
        }

        setSubmitSuccess(
          `Thank you, ${formData.name}! Your inquiry has been registered with SPNW admissions.`
        );
        setDirectWhatsAppUrl(data.directWhatsAppUrl || null);

        // Reset form fields
        setFormData({
          name: '',
          contact: '',
          interest: formData.interest,
          message: '',
        });
      } catch (err: unknown) {
        const errorMsg =
          err instanceof Error
            ? err.message
            : 'Unable to connect to admissions service. Please contact us directly via WhatsApp or phone.';
        setApiError(errorMsg);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Scroll to form utility
  const selectInterestAndScroll = (interest: InterestType) => {
    setFormData((prev) => ({ ...prev, interest }));
    const formEl = document.getElementById('contact-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Accordion FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How can I inquire about English language courses?',
      answer:
        'You can select "English Language Courses" in our inquiry form above, or call or message our admissions office on WhatsApp at 03361325672. We will provide detailed schedules for Spoken English, Grammar, CEFR, and IELTS preparation tracks.',
    },
    {
      question: 'How can I inquire about computer courses?',
      answer:
        'Select "Computer Courses" in the form or visit our campus at House #747, Street 33, D-4, Phase 1, Super Market, Hayatabad, Peshawar. Our computer institute advisors are available to guide you through available tracks including Web Development, Programming Logic, MS Office Productivity, and Digital Skills.',
    },
    {
      question: 'Where is SPNW Educational Palace located?',
      answer:
        'SPNW Educational Palace is located at House #747, Street 33, D-4, Phase 1, Super Market, Hayatabad, Peshawar, Khyber Pakhtunkhwa, Pakistan.',
    },
    {
      question: 'What are the academy’s opening hours for visits and counseling?',
      answer:
        'Our campus is open Monday through Saturday from 2:00 PM to 8:00 PM for classes, faculty consultations, and admissions.',
    },
    {
      question: 'Can I speak directly with an admissions advisor before visiting?',
      answer:
        'Yes. You can call our primary admissions line or start an immediate WhatsApp chat at 03361325672. Our team provides verified course schedules and guidance before your on-campus visit.',
    },
  ];

  return (
    <>
      {/* =====================================================
          SECTION: SEPARATE COURSE INQUIRIES (TWO INSTITUTES)
      ====================================================== */}
      <section className="py-14 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#F5F7FB] text-[#0B1730] border border-slate-200 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#D4A017]" />
              <span>Select Your Area of Inquiry</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#0B1730] tracking-tight">
              Two Specialized Institutes Under One Roof
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Choose your educational area below to preselect it in the inquiry form and receive dedicated guidance from our department counselors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Area 1: English Language Institute Card */}
            <div
              onClick={() => selectInterestAndScroll('english')}
              className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 cursor-pointer text-left group ${
                formData.interest === 'english'
                  ? 'border-blue-600 bg-blue-50/50 shadow-md ring-2 ring-blue-500/20'
                  : 'border-slate-200 bg-white hover:border-blue-300 hover:shadow-lg'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-700 text-white flex items-center justify-center shadow-md">
                  <BookOpen className="w-6 h-6" />
                </div>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                    formData.interest === 'english'
                      ? 'bg-blue-700 text-white'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {formData.interest === 'english' ? 'Selected' : 'Click to Select'}
                </span>
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                English Language Institute
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Inquire about Spoken English, Functional Grammar, CEFR Structured Progression, Academic Vocabulary, and IELTS preparation.
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs font-bold text-blue-700">
                <span>Inquire for English Courses</span>
                <span className="text-blue-700 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>

            {/* Area 2: Computer Institute Card */}
            <div
              onClick={() => selectInterestAndScroll('computer')}
              className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 cursor-pointer text-left group ${
                formData.interest === 'computer'
                  ? 'border-blue-600 bg-blue-50/50 shadow-md ring-2 ring-blue-500/20'
                  : 'border-slate-200 bg-white hover:border-blue-300 hover:shadow-lg'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#0B1730] text-[#F4CF72] flex items-center justify-center shadow-md">
                  <Laptop className="w-6 h-6 text-[#D4A017]" />
                </div>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                    formData.interest === 'computer'
                      ? 'bg-[#0B1730] text-[#F4CF72]'
                      : 'bg-slate-100 text-slate-800'
                  }`}
                >
                  {formData.interest === 'computer' ? 'Selected' : 'Click to Select'}
                </span>
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#0B1730] transition-colors">
                Computer Institute
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Inquire about Web Development, Programming Fundamentals, MS Office Suite (Word, Excel, PowerPoint), and Practical IT.
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs font-bold text-blue-700">
                <span>Inquire for Computer Courses</span>
                <span className="text-blue-700 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          SECTION: CONTACT FORM
      ====================================================== */}
      <section
        id="contact-form"
        className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200/80 scroll-mt-20"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-slate-200 shadow-xl relative overflow-hidden">
            {/* Subtle corner badge */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-100/60 to-transparent rounded-bl-full pointer-events-none" />

            <div className="max-w-2xl mb-8">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-blue-600" />
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-700 sm:text-xs">
                  Direct Admission Inquiry
                </span>
              </div>

              <h2 className="mt-4 font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1730] tracking-tight">
                Send an Inquiry to SPNW
              </h2>

              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Fill in your details below. Our academic counseling team will contact you with course structures, batch schedules, and enrollment guidelines.
              </p>
            </div>

            {/* Submission Success Alert */}
            {submitSuccess && (
              <div className="mb-8 p-5 sm:p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 animate-fadeIn">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="space-y-3 flex-1">
                    <div>
                      <h4 className="font-semibold text-sm text-emerald-900">
                        Inquiry Registered Successfully
                      </h4>
                      <p className="text-xs sm:text-sm text-emerald-700 mt-1">
                        {submitSuccess}
                      </p>
                    </div>

                    {directWhatsAppUrl && (
                      <div className="pt-2">
                        <p className="text-xs text-emerald-800 font-medium mb-2">
                          Need instant assistance? Send your message straight to our verified admissions WhatsApp:
                        </p>
                        <a
                          href={directWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 shadow-md transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>Continue with WhatsApp Counselor</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* API Error Alert */}
            {apiError && (
              <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm">
                  <p className="font-semibold">{apiError}</p>
                  <p className="mt-1 text-rose-700">
                    You can contact our admissions desk directly via phone at{' '}
                    <a href={`tel:${academyData.contact.phonePrimary.replace(/\s+/g, '')}`} className="underline font-bold">
                      {academyData.contact.phonePrimary}
                    </a>{' '}
                    or WhatsApp at{' '}
                    <a href={academyData.contact.whatsappLink} className="underline font-bold" target="_blank" rel="noopener noreferrer">
                      {academyData.contact.whatsapp}
                    </a>.
                  </p>
                </div>
              </div>
            )}

            {/* Form Element */}
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Name & Contact Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name */}
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Muhammad Ahmad"
                    aria-required="true"
                    aria-invalid={!!errors.name}
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                      errors.name
                        ? 'border-rose-400 focus:ring-rose-200'
                        : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Phone or Email */}
                <div>
                  <label htmlFor="contact" className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                    Phone Number or Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="contact"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    placeholder="e.g. 0300 1234567 or email@domain.com"
                    aria-required="true"
                    aria-invalid={!!errors.contact}
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                      errors.contact
                        ? 'border-rose-400 focus:ring-rose-200'
                        : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                    }`}
                  />
                  {errors.contact && (
                    <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.contact}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Area of Interest Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-2.5">
                  Area of Interest <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'english', label: 'English Language Courses', icon: BookOpen },
                    { id: 'computer', label: 'Computer Courses', icon: Laptop },
                    { id: 'general', label: 'General Academy Inquiry', icon: HelpCircle },
                  ].map((option) => {
                    const Icon = option.icon;
                    const isSelected = formData.interest === option.id;
                    return (
                      <button
                        type="button"
                        key={option.id}
                        onClick={() => setFormData((prev) => ({ ...prev, interest: option.id as InterestType }))}
                        className={`flex items-center gap-2.5 p-3.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer text-left ${
                          isSelected
                            ? 'bg-[#0B1730] text-[#F4CF72] border-[#D4A017] shadow-sm ring-1 ring-[#D4A017]'
                            : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200'
                        }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#D4A017]' : 'text-slate-500'}`} />
                        <span>{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Message / Question */}
              <div>
                <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                  Message or Questions <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what you would like to know regarding classes, timing, prerequisites, or campus visits..."
                  aria-required="true"
                  aria-invalid={!!errors.message}
                  className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                    errors.message
                      ? 'border-rose-400 focus:ring-rose-200'
                      : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Submit Buttons Row */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-200 shadow-md transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry</span>
                    </>
                  )}
                </button>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="w-3.5 h-3.5 text-blue-600" />
                  <span>Counselors respond Mon – Sat (2:00 PM – 8:00 PM)</span>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* =====================================================
          SECTION: FREQUENTLY ASKED QUESTIONS
      ====================================================== */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200 mb-3">
              <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
              <span>Common Inquiries</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#0B1730] tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Find clear, verified answers to common questions about admissions, contact channels, and academy location.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="border border-slate-200 rounded-2xl overflow-hidden transition-all duration-200 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-serif text-base sm:text-lg font-bold text-slate-900 hover:text-blue-700 transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-blue-600 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Quick FAQ Footer Callout */}
          <div className="mt-10 p-5 rounded-2xl bg-[#F5F7FB] border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-blue-600" />
              <p className="text-xs sm:text-sm text-slate-700">
                Have a question not listed here? Speak to our counselor directly at{' '}
                <span className="font-semibold text-slate-900">{academyData.contact.phonePrimary}</span>
              </p>
            </div>
            <a
              href={`tel:${academyData.contact.phonePrimary.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-blue-700 bg-white border border-slate-200 hover:border-blue-300 hover:bg-slate-50 transition-colors shrink-0"
            >
              <span>Call Us Now</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
