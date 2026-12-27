'use client';

import React, { useState } from 'react';
import {
  Star,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
  GraduationCap,
  User,
  MessageSquareText,
} from 'lucide-react';
import Modal from '@/components/ui/Modal';
import { ApiRequestError, testimonialsService } from '@/services';

const COURSE_SUGGESTIONS = [
  'SPNW Series Blue Beginner',
  'SPNW Series A1 — Elementary Foundation',
  'SPNW Series A2 — Elementary Development',
  'SPNW Series B1 — Intermediate Stage',
  'SPNW Series B2 — Upper-Intermediate Stage',
  'SPNW Series C1 — Advanced Stage',
  'SPNW Series C2 — Proficiency Stage',
  'Special Conversation',
  'Special Grammar',
  'Special Pronunciation',
  'IELTS Preparation',
  'PTE Preparation',
  'Duolingo English Test (DET)',
  'TOEFL Preparation',
  'MS Office (Word, Excel, PowerPoint)',
  'CIT (Certificate in Information Technology)',
  'DIT (Diploma in Information Technology)',
  'Graphic Designing & Multimedia',
  'Web Development & Programming',
  'Digital Skills & Freelancing',
  'Calligraphy & Handwriting',
  'Academic Tuition Classes',
];

const RATING_LABELS: Record<number, string> = {
  1: '1 / 5 — Needs Improvement',
  2: '2 / 5 — Fair',
  3: '3 / 5 — Good',
  4: '4 / 5 — Very Good',
  5: '5 / 5 — Excellent',
};

interface WriteReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ReviewFormState {
  name: string;
  course: string;
  rating: number;
  quote: string;
  website: string;
}

const initialFormState: ReviewFormState = {
  name: '',
  course: '',
  rating: 0,
  quote: '',
  website: '',
};

export default function WriteReviewModal({
  isOpen,
  onClose,
}: WriteReviewModalProps) {
  const [form, setForm] = useState<ReviewFormState>(initialFormState);
  const [hoveredRating, setHoveredRating] = useState<number>(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedReview, setSubmittedReview] = useState<{
    name: string;
    course: string;
    rating: number;
  } | null>(null);

  const resetAndClose = () => {
    if (isSubmitting) return;
    setForm(initialFormState);
    setHoveredRating(0);
    setErrors({});
    setApiError(null);
    setSubmittedReview(null);
    onClose();
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    const trimmedName = form.name.trim();
    const trimmedCourse = form.course.trim();
    const trimmedQuote = form.quote.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    } else if (trimmedName.length > 100) {
      nextErrors.name = 'Full name cannot exceed 100 characters.';
    }

    if (trimmedCourse.length < 2) {
      nextErrors.course = 'Please enter the course you studied.';
    } else if (trimmedCourse.length > 140) {
      nextErrors.course = 'Course name cannot exceed 140 characters.';
    }

    if (!Number.isInteger(form.rating) || form.rating < 1 || form.rating > 5) {
      nextErrors.rating = 'Please select a star rating between 1 and 5.';
    }

    if (trimmedQuote.length < 10) {
      nextErrors.quote =
        'Please write at least 10 characters sharing your learning experience.';
    } else if (trimmedQuote.length > 1200) {
      nextErrors.quote = 'Written review cannot exceed 1200 characters.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const created = await testimonialsService.submitPublicReview({
        name: form.name.trim(),
        course: form.course.trim(),
        rating: form.rating,
        quote: form.quote.trim(),
        website: form.website,
      });

      setSubmittedReview({
        name: created.name || form.name.trim(),
        course: created.course || form.course.trim(),
        rating: created.rating || form.rating,
      });
    } catch (err) {
      if (err instanceof ApiRequestError) {
        if (err.errors && err.errors.length > 0) {
          const fieldErrs: Record<string, string> = {};
          for (const item of err.errors) {
            if (item.field && !fieldErrs[item.field]) {
              fieldErrs[item.field] = item.message;
            }
          }
          setErrors((prev) => ({ ...prev, ...fieldErrs }));
        }
        setApiError(err.message);
      } else {
        setApiError(
          'Unable to submit your review right now. Please check your connection and try again.'
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeStarDisplay = hoveredRating || form.rating;

  return (
    <Modal
      isOpen={isOpen}
      onClose={resetAndClose}
      title={submittedReview ? 'Review Submitted' : 'Share Your SPNW Experience'}
      subtitle={
        submittedReview
          ? 'Thank you for contributing your feedback.'
          : 'Tell prospective students about your course, instructors, and progress at SPNW Educational Palace.'
      }
      maxWidth="lg"
    >
      {submittedReview ? (
        <div className="py-4 text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto shadow-xs">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h4 className="font-serif text-xl sm:text-2xl font-bold tracking-[-0.01em] leading-snug text-[#061D35]">
              Thank You, {submittedReview.name}!
            </h4>
            <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              Your review for{' '}
              <span className="font-semibold text-[#061D35]">
                {submittedReview.course}
              </span>{' '}
              has been received and is currently{' '}
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-[#FFF8E7] text-[#D49B28] border border-[#F5B83D]/40">
                Pending Approval
              </span>
              . Once verified by our administration team, it will appear on the Testimonials page.
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5F8FC] border border-slate-200">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < submittedReview.rating
                    ? 'fill-[#F5B83D] text-[#D49B28]'
                    : 'text-slate-300'
                }`}
              />
            ))}
            <span className="text-xs font-bold text-[#061D35] ml-1">
              {submittedReview.rating}.0 / 5
            </span>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={resetAndClose}
              className="w-full sm:w-auto px-8 py-3 rounded-xl font-bold text-sm bg-[#061D35] hover:bg-[#082746] text-white shadow-md transition-all cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {apiError && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
              <span>{apiError}</span>
            </div>
          )}

          {/* Honeypot anti-spam field */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="review-website">Website</label>
            <input
              id="review-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />
          </div>

          {/* Full Name */}
          <div>
            <label
              htmlFor="review-name"
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#061D35] mb-1.5"
            >
              <User className="w-3.5 h-3.5 text-[#D49B28]" aria-hidden="true" />
              <span>Full Name</span>
              <span className="text-rose-500">*</span>
            </label>
            <input
              id="review-name"
              name="name"
              type="text"
              required
              maxLength={100}
              disabled={isSubmitting}
              value={form.name}
              onChange={(e) => {
                setForm({ ...form, name: e.target.value });
                if (errors.name) setErrors({ ...errors, name: '' });
              }}
              placeholder="e.g. Ayesha Khan"
              className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#061D35] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F5B83D]/60 transition-all disabled:opacity-60 ${
                errors.name ? 'border-rose-400' : 'border-slate-200 focus:border-[#F5B83D]'
              }`}
            />
            {errors.name && (
              <p className="text-xs text-rose-600 font-medium mt-1">{errors.name}</p>
            )}
          </div>

          {/* Course Studied */}
          <div>
            <label
              htmlFor="review-course"
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#061D35] mb-1.5"
            >
              <GraduationCap className="w-3.5 h-3.5 text-[#D49B28]" aria-hidden="true" />
              <span>Course Studied</span>
              <span className="text-rose-500">*</span>
            </label>
            <input
              id="review-course"
              name="course"
              type="text"
              list="spnw-review-courses"
              required
              maxLength={140}
              disabled={isSubmitting}
              value={form.course}
              onChange={(e) => {
                setForm({ ...form, course: e.target.value });
                if (errors.course) setErrors({ ...errors, course: '' });
              }}
              placeholder="Select or type your course (e.g. IELTS Preparation, DIT)"
              className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#061D35] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F5B83D]/60 transition-all disabled:opacity-60 ${
                errors.course ? 'border-rose-400' : 'border-slate-200 focus:border-[#F5B83D]'
              }`}
            />
            <datalist id="spnw-review-courses">
              {COURSE_SUGGESTIONS.map((courseName) => (
                <option key={courseName} value={courseName} />
              ))}
            </datalist>
            {errors.course && (
              <p className="text-xs text-rose-600 font-medium mt-1">{errors.course}</p>
            )}
          </div>

          {/* Star Rating */}
          <div>
            <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#061D35] mb-1.5">
              <Star className="w-3.5 h-3.5 text-[#D49B28] fill-[#F5B83D]" aria-hidden="true" />
              <span>Star Rating</span>
              <span className="text-rose-500">*</span>
            </span>
            <div
              role="radiogroup"
              aria-label="Star Rating"
              className={`flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl border bg-[#F5F8FC] ${
                errors.rating ? 'border-rose-400' : 'border-slate-200'
              }`}
              onMouseLeave={() => setHoveredRating(0)}
            >
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((value) => {
                  const isFilled = value <= activeStarDisplay;
                  const isSelected = form.rating === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      aria-label={`Rate ${value} out of 5 stars`}
                      disabled={isSubmitting}
                      onMouseEnter={() => setHoveredRating(value)}
                      onClick={() => {
                        setForm({ ...form, rating: value });
                        if (errors.rating) setErrors({ ...errors, rating: '' });
                      }}
                      className="p-1 rounded-lg transition-colors duration-150 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] cursor-pointer disabled:opacity-60"
                    >
                      <Star
                        className={`w-7 h-7 transition-colors ${
                          isFilled
                            ? 'fill-[#F5B83D] text-[#D49B28]'
                            : 'text-slate-300 hover:text-[#F5B83D]/70'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <span className="text-xs font-semibold text-[#061D35]">
                {activeStarDisplay > 0
                  ? RATING_LABELS[activeStarDisplay]
                  : 'Select 1 to 5 stars'}
              </span>
            </div>
            {errors.rating && (
              <p className="text-xs text-rose-600 font-medium mt-1">{errors.rating}</p>
            )}
          </div>

          {/* Written Review */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="review-quote"
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#061D35]"
              >
                <MessageSquareText
                  className="w-3.5 h-3.5 text-[#D49B28]"
                  aria-hidden="true"
                />
                <span>Written Review</span>
                <span className="text-rose-500">*</span>
              </label>
              <span className="text-[11px] font-medium text-slate-400">
                {form.quote.trim().length} / 1200
              </span>
            </div>
            <textarea
              id="review-quote"
              name="quote"
              rows={4}
              required
              maxLength={1200}
              disabled={isSubmitting}
              value={form.quote}
              onChange={(e) => {
                setForm({ ...form, quote: e.target.value });
                if (errors.quote) setErrors({ ...errors, quote: '' });
              }}
              placeholder="Share what you learned, how the instructors supported you, and how SPNW helped you achieve your goals..."
              className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#061D35] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F5B83D]/60 transition-all resize-y disabled:opacity-60 ${
                errors.quote ? 'border-rose-400' : 'border-slate-200 focus:border-[#F5B83D]'
              }`}
            />
            {errors.quote && (
              <p className="text-xs text-rose-600 font-medium mt-1">{errors.quote}</p>
            )}
          </div>

          <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-slate-100">
            <p className="text-[11px] text-slate-500">
              Reviews are checked by an administrator before publishing.
            </p>
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={resetAndClose}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 rounded-xl text-sm font-bold bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] shadow-md shadow-[#F5B83D]/25 transition-colors duration-200 motion-reduce:transition-none inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting Review...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Review</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      )}
    </Modal>
  );
}
