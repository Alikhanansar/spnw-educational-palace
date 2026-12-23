'use client';

import React, { useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, CheckCircle, Sparkles, Send, MessageCircle, Loader2 } from 'lucide-react';
import { academyData } from '@/data/academy';
import { enquiriesService } from '@/services';
import {
  admissionProgramOptions,
  isAdmissionProgram,
  resolveAdmissionProgram,
} from '@/lib/validations';
import { useAccessibleOverlay } from '@/hooks/useAccessibleOverlay';

interface EnrollmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCourse?: string;
}

export default function EnrollmentModal({
  isOpen,
  onClose,
  defaultCourse = 'English Language Institute (General)',
}: EnrollmentModalProps) {
  const fieldId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const resolvedDefaultCourse = resolveAdmissionProgram(defaultCourse);
  const specificTrackLabel =
    defaultCourse &&
    resolvedDefaultCourse &&
    defaultCourse.trim() !== resolvedDefaultCourse &&
    defaultCourse.trim() !== 'English Language Institute'
      ? defaultCourse.trim()
      : '';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    course: resolvedDefaultCourse,
    notes: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const [prevOpen, setPrevOpen] = useState(isOpen);
  const [prevCourseProp, setPrevCourseProp] = useState(defaultCourse);
  if (isOpen !== prevOpen || defaultCourse !== prevCourseProp) {
    setPrevOpen(isOpen);
    setPrevCourseProp(defaultCourse);
    if (isOpen) {
      setFormData((prev) => ({ ...prev, course: resolvedDefaultCourse }));
      setSubmissionError(null);
      setIsSubmitted(false);
    }
  }

  useAccessibleOverlay({
    isOpen,
    onClose,
    containerRef: dialogRef,
    initialFocusRef: closeButtonRef,
  });

  if (!isOpen || typeof document === 'undefined') return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmissionProgram(formData.course)) {
      setSubmissionError('Please select a valid available course.');
      return;
    }

    setIsSubmitting(true);
    setSubmissionError(null);
    try {
      const lowerCourse = formData.course.toLowerCase();
      const inferredInterest =
        lowerCourse.includes('english') ||
        lowerCourse.includes('series') ||
        lowerCourse.includes('perspectives') ||
        lowerCourse.includes('grammar') ||
        lowerCourse.includes('pronunciation') ||
        lowerCourse.includes('conversation')
          ? 'english'
          : lowerCourse.includes('handwriting') || lowerCourse.includes('calligraphy')
          ? 'calligraphy'
          : lowerCourse.includes('computer') ||
            lowerCourse.includes('office') ||
            lowerCourse.includes('cit') ||
            lowerCourse.includes('dit') ||
            lowerCourse.includes('web')
          ? 'computer'
          : 'general';

      const inquiryTarget =
        specificTrackLabel && formData.course === resolvedDefaultCourse
          ? `${specificTrackLabel} (${formData.course})`
          : formData.course;

      await enquiriesService.create({
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        contact: formData.phone.trim(),
        course: formData.course,
        subject: `Course Inquiry: ${inquiryTarget}`,
        interest: inferredInterest,
        message:
          formData.notes?.trim() ||
          `Course inquiry for ${inquiryTarget}.`,
        source: 'enrollment-modal',
      });
      setIsSubmitted(true);
    } catch (error) {
      setSubmissionError(
        error instanceof Error ? error.message : 'Unable to submit your inquiry. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-[#061D35]/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enrollment-modal-title"
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#061D35] text-white p-6 sm:p-7 border-b border-[#082746] relative">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D]"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#F5B83D]/20 text-[#FFC957] border border-[#F5B83D]/40 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#F5B83D]" />
            <span>Course Inquiry</span>
          </div>

          <h2
            id="enrollment-modal-title"
            className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-[-0.015em] leading-[1.2]"
          >
            Inquire at <span className="text-[#F5B83D]">SPNW Palace</span>
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            Fill out this quick form to ask about schedules, fees, or course details in Hayatabad.
          </p>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-7">
          {isSubmitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#061D35]">
                Inquiry Received!
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you, <span className="font-semibold text-[#061D35]">{formData.name || 'Learner'}</span>. Our team will contact you within 24 hours regarding <span className="font-semibold text-[#061D35]">{formData.course}</span>.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={`https://wa.me/923361325672?text=Salam%2C%20my%20name%20is%20${encodeURIComponent(
                    formData.name
                  )}%20and%20I%20would%20like%20information%20about%20${encodeURIComponent(
                    formData.course
                  )}%20at%20SPNW%20Educational%20Palace.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-3 rounded-full text-sm font-semibold text-[#061D35] bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor={`${fieldId}-name`}
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id={`${fieldId}-name`}
                  type="text"
                  required
                  placeholder="e.g. Rehan Khan"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F5B83D] focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor={`${fieldId}-phone`}
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                >
                  WhatsApp / Phone Number *
                </label>
                <input
                  id={`${fieldId}-phone`}
                  type="tel"
                  required
                  placeholder="e.g. 0300 1234567"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F5B83D] focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor={`${fieldId}-course`}
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                >
                  Select Program *
                </label>
                <select
                  id={`${fieldId}-course`}
                  required
                  value={formData.course}
                  onChange={(e) => {
                    setFormData({ ...formData, course: e.target.value });
                    setSubmissionError(null);
                  }}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F5B83D] focus:border-transparent transition-all bg-white"
                >
                  <option value="" disabled>
                    Choose an available course
                  </option>
                  {admissionProgramOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {specificTrackLabel && formData.course === resolvedDefaultCourse && (
                  <p className="mt-1.5 text-xs font-medium text-[#061D35]/80">
                    Selected course: <span className="font-semibold text-[#061D35]">{specificTrackLabel}</span>
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                  Institute Timings
                </label>
                <div
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-[#061D35]"
                  aria-label="Institute Timings: 2:00 PM – 8:00 PM, Monday–Saturday"
                >
                  Institute Timings: 2:00 PM – 8:00 PM, Monday–Saturday
                </div>
              </div>

              {submissionError && (
                <p role="alert" className="text-sm text-red-600">
                  {submissionError}
                </p>
              )}

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-full font-semibold text-sm bg-gradient-to-r from-[#F5B83D] to-[#FFC957] text-[#061D35] hover:brightness-105 active:scale-[0.98] shadow-lg shadow-[#F5B83D]/30 transition-all cursor-pointer disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-[#061D35]" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Course Inquiry</span>
                      <Send className="w-4 h-4 text-[#061D35]" />
                    </>
                  )}
                </button>
              </div>

              <div className="text-center pt-2">
                <p className="text-xs text-slate-500">
                  Or call campus helpline:{' '}
                  <a
                    href={`tel:${academyData.contact.phonePrimary.replace(/\s+/g, '')}`}
                    className="font-semibold text-[#061D35] hover:underline"
                  >
                    {academyData.contact.phonePrimary}
                  </a>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
