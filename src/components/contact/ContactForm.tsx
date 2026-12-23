'use client';

import React, { useState } from 'react';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import Button from '@/components/ui/Button';
import { CheckCircle, AlertCircle, MessageCircle } from 'lucide-react';
import { validateContactForm } from '@/lib/validations';
import { enquiriesService } from '@/services';

const interestOptions = [
  { value: 'english', label: 'English Language Institute Courses' },
  { value: 'computer', label: 'Computer Science & IT Programs' },
  { value: 'general', label: 'General Academy Admissions Inquiry' },
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    interest: 'english',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successResponse, setSuccessResponse] = useState<{ message: string; whatsappUrl?: string } | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (apiError) setApiError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);
    setApiError(null);

    try {
      const interest =
        formData.interest === 'english' || formData.interest === 'computer'
          ? formData.interest
          : 'general';
      const data = await enquiriesService.create({
        name: formData.name.trim(),
        contact: formData.contact.trim(),
        phone: formData.contact.includes('@') ? undefined : formData.contact.trim(),
        email: formData.contact.includes('@') ? formData.contact.trim() : undefined,
        interest,
        message: formData.message.trim(),
        source: 'contact',
      });

      setSuccessResponse({
        message: 'Your inquiry has been registered with SPNW Educational Palace.',
        whatsappUrl: data.directWhatsAppUrl,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to submit your inquiry right now. Please try again or reach out via WhatsApp.';
      setApiError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (successResponse) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-emerald-200 shadow-xl text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle className="w-8 h-8" />
        </div>

        <h3 className="font-heading font-bold text-2xl text-[#061D35]">
          Inquiry Successfully Sent!
        </h3>

        <p className="text-sm text-slate-600 leading-relaxed">
          {successResponse.message}
        </p>

        {successResponse.whatsappUrl && (
          <div className="pt-2">
            <a
              href={successResponse.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/25 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Connect with Admissions on WhatsApp</span>
            </a>
          </div>
        )}

        <div className="pt-4">
          <button
            onClick={() => {
              setSuccessResponse(null);
              setFormData({ name: '', contact: '', interest: 'english', message: '' });
            }}
            className="text-xs font-semibold text-slate-500 hover:text-[#061D35] underline cursor-pointer"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-navy-card space-y-5"
    >
      <div className="border-b border-slate-100 pb-4">
        <h3 className="font-heading font-bold text-xl text-[#061D35]">
          Send Us a Message
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          Have a specific inquiry about classes, fees, or timings? Fill out the form below.
        </p>
      </div>

      {apiError && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
          <span>{apiError}</span>
        </div>
      )}

      <Input
        label="Your Full Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="e.g. Tariq Khan"
        error={errors.name}
        required
      />

      <Input
        label="Phone Number or Email"
        name="contact"
        value={formData.contact}
        onChange={handleChange}
        placeholder="e.g. 0300 1234567 or email@domain.com"
        error={errors.contact}
        required
      />

      <Select
        label="Area of Interest"
        name="interest"
        value={formData.interest}
        onChange={handleChange}
        options={interestOptions}
      />

      <Textarea
        label="Message / Inquiry Details"
        name="message"
        value={formData.message}
        onChange={handleChange}
        rows={4}
        placeholder="Tell us what level or shift you are interested in..."
        error={errors.message}
        required
      />

      <div className="pt-2">
        <Button
          type="submit"
          variant="gold"
          size="lg"
          className="w-full"
          isLoading={isSubmitting}
        >
          Send Inquiry
        </Button>
      </div>
    </form>
  );
}
