'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  User,
  Mail,
  Phone,
  Car,
  AlertCircle,
  FileText,
  Loader2,
  CheckCircle,
} from 'lucide-react';
import { PORSCHE_MODELS, generateYearOptions } from '@/lib/porsche-models';
import FileUpload from '@/components/ui/FileUpload';
import SLADisplay from '@/components/ui/SLADisplay';

interface FormData {
  name: string;
  email: string;
  phone: string;
  year: string;
  model: string;
  vin: string;
  symptoms: string;
  errorCodes: string;
}

interface DiagnosticIntakeFormProps {
  serviceType: 'intro' | 'email' | 'video' | 'retainer';
}

export default function DiagnosticIntakeForm({ serviceType }: DiagnosticIntakeFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    year: '',
    model: '',
    vin: '',
    symptoms: '',
    errorCodes: '',
  });
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const years = generateYearOptions();

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.year) {
      newErrors.year = 'Year is required';
    }

    if (!formData.model) {
      newErrors.model = 'Model is required';
    }

    if (!formData.symptoms.trim()) {
      newErrors.symptoms = 'Please describe the symptoms';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Create form data for file upload
      const submitData = new FormData();
      submitData.append('serviceType', serviceType);
      submitData.append('name', formData.name);
      submitData.append('email', formData.email);
      submitData.append('phone', formData.phone);
      submitData.append('year', formData.year);
      submitData.append('model', formData.model);
      submitData.append('vin', formData.vin);
      submitData.append('symptoms', formData.symptoms);
      submitData.append('errorCodes', formData.errorCodes);

      // Append files
      files.forEach((file) => {
        submitData.append('files', file);
      });

      const response = await fetch('/api/tickets', {
        method: 'POST',
        body: submitData,
      });

      const result = await response.json();

      if (response.ok) {
        setSubmitStatus('success');
        setSubmitMessage(
          serviceType === 'intro'
            ? 'Redirecting to schedule your call...'
            : 'Your diagnostic request has been submitted. Check your email for confirmation.'
        );

        // For paid services, redirect to payment
        if (serviceType !== 'intro' && result.checkoutUrl) {
          window.location.href = result.checkoutUrl;
        } else if (serviceType === 'intro' && result.calendlyUrl) {
          // Redirect to Calendly for free intro call
          window.location.href = result.calendlyUrl;
        }
      } else {
        setSubmitStatus('error');
        setSubmitMessage(result.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setSubmitStatus('error');
      setSubmitMessage('Failed to submit. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isEmailOrVideo = serviceType === 'email' || serviceType === 'video';

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* SLA Display for email diagnostics */}
      {serviceType === 'email' && <SLADisplay />}

      {/* Contact Information */}
      <div className="space-y-4">
        <h3 className="font-display text-lg font-semibold text-[#F0F0F0] flex items-center gap-2">
          <User className="w-5 h-5 text-[#3461D2]" />
          Contact Information
        </h3>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-[#A0A0A0] mb-1.5">
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-[#1A1A1A] border rounded-lg text-[#F0F0F0] placeholder-[#606060] focus:outline-none focus:border-[#3461D2] transition-colors ${
                errors.name ? 'border-[#D23434]' : 'border-white/10'
              }`}
              placeholder="John Smith"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-[#D23434]">{errors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[#A0A0A0] mb-1.5">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-[#1A1A1A] border rounded-lg text-[#F0F0F0] placeholder-[#606060] focus:outline-none focus:border-[#3461D2] transition-colors ${
                errors.email ? 'border-[#D23434]' : 'border-white/10'
              }`}
              placeholder="john@example.com"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-[#D23434]">{errors.email}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-[#A0A0A0] mb-1.5">
            Phone Number *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={`w-full px-4 py-3 bg-[#1A1A1A] border rounded-lg text-[#F0F0F0] placeholder-[#606060] focus:outline-none focus:border-[#3461D2] transition-colors ${
              errors.phone ? 'border-[#D23434]' : 'border-white/10'
            }`}
            placeholder="(555) 123-4567"
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-[#D23434]">{errors.phone}</p>
          )}
        </div>
      </div>

      {/* Vehicle Information */}
      <div className="space-y-4">
        <h3 className="font-display text-lg font-semibold text-[#F0F0F0] flex items-center gap-2">
          <Car className="w-5 h-5 text-[#3461D2]" />
          Vehicle Information
        </h3>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="year" className="block text-sm font-medium text-[#A0A0A0] mb-1.5">
              Year *
            </label>
            <select
              id="year"
              name="year"
              value={formData.year}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-[#1A1A1A] border rounded-lg text-[#F0F0F0] focus:outline-none focus:border-[#3461D2] transition-colors ${
                errors.year ? 'border-[#D23434]' : 'border-white/10'
              }`}
            >
              <option value="">Select Year</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
            {errors.year && (
              <p className="mt-1 text-sm text-[#D23434]">{errors.year}</p>
            )}
          </div>

          <div>
            <label htmlFor="model" className="block text-sm font-medium text-[#A0A0A0] mb-1.5">
              Model *
            </label>
            <select
              id="model"
              name="model"
              value={formData.model}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-[#1A1A1A] border rounded-lg text-[#F0F0F0] focus:outline-none focus:border-[#3461D2] transition-colors ${
                errors.model ? 'border-[#D23434]' : 'border-white/10'
              }`}
            >
              <option value="">Select Model</option>
              {PORSCHE_MODELS.map((model) => (
                <option key={model} value={model}>
                  {model}
                </option>
              ))}
            </select>
            {errors.model && (
              <p className="mt-1 text-sm text-[#D23434]">{errors.model}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="vin" className="block text-sm font-medium text-[#A0A0A0] mb-1.5">
            VIN (Optional)
          </label>
          <input
            type="text"
            id="vin"
            name="vin"
            value={formData.vin}
            onChange={handleChange}
            maxLength={17}
            className="w-full px-4 py-3 bg-[#1A1A1A] border border-white/10 rounded-lg text-[#F0F0F0] placeholder-[#606060] focus:outline-none focus:border-[#3461D2] transition-colors uppercase"
            placeholder="WP0AB29985S123456"
          />
          <p className="mt-1 text-xs text-[#A0A0A0]">
            Providing your VIN helps with more accurate diagnostics
          </p>
        </div>
      </div>

      {/* Symptoms & Error Codes */}
      <div className="space-y-4">
        <h3 className="font-display text-lg font-semibold text-[#F0F0F0] flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-[#3461D2]" />
          Issue Details
        </h3>

        <div>
          <label htmlFor="symptoms" className="block text-sm font-medium text-[#A0A0A0] mb-1.5">
            Describe the Symptoms *
          </label>
          <textarea
            id="symptoms"
            name="symptoms"
            value={formData.symptoms}
            onChange={handleChange}
            rows={5}
            className={`w-full px-4 py-3 bg-[#1A1A1A] border rounded-lg text-[#F0F0F0] placeholder-[#606060] focus:outline-none focus:border-[#3461D2] transition-colors resize-none ${
              errors.symptoms ? 'border-[#D23434]' : 'border-white/10'
            }`}
            placeholder="Describe what you're experiencing. Include when it started, conditions when it occurs, any patterns you've noticed, and what you've already tried..."
          />
          {errors.symptoms && (
            <p className="mt-1 text-sm text-[#D23434]">{errors.symptoms}</p>
          )}
        </div>

        <div>
          <label htmlFor="errorCodes" className="block text-sm font-medium text-[#A0A0A0] mb-1.5">
            Error Codes (Optional)
          </label>
          <input
            type="text"
            id="errorCodes"
            name="errorCodes"
            value={formData.errorCodes}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-[#1A1A1A] border border-white/10 rounded-lg text-[#F0F0F0] placeholder-[#606060] focus:outline-none focus:border-[#3461D2] transition-colors"
            placeholder="P0171, P0420, etc."
          />
          <p className="mt-1 text-xs text-[#A0A0A0]">
            List any fault codes from your scan tool, separated by commas
          </p>
        </div>
      </div>

      {/* File Upload - Only for email and video */}
      {isEmailOrVideo && (
        <div className="space-y-4">
          <h3 className="font-display text-lg font-semibold text-[#F0F0F0] flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#3461D2]" />
            Supporting Media (Optional)
          </h3>
          <p className="text-sm text-[#A0A0A0]">
            Upload images, videos, or audio recordings that help document the issue.
          </p>
          <FileUpload onFilesChange={setFiles} maxFiles={5} />
        </div>
      )}

      {/* Submit Status */}
      {submitStatus === 'success' && (
        <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/20 rounded-lg p-4">
          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
          <p className="text-green-400">{submitMessage}</p>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="flex items-center gap-3 bg-[#D23434]/10 border border-[#D23434]/20 rounded-lg p-4">
          <AlertCircle className="w-5 h-5 text-[#D23434] flex-shrink-0" />
          <p className="text-[#D23434]">{submitMessage}</p>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting || submitStatus === 'success'}
        className="w-full btn-primary py-4 rounded-lg font-medium text-white text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Submitting...
          </>
        ) : submitStatus === 'success' ? (
          <>
            <CheckCircle className="w-5 h-5" />
            Submitted
          </>
        ) : serviceType === 'intro' ? (
          'Continue to Schedule Call'
        ) : (
          'Submit & Continue to Payment'
        )}
      </button>

      <p className="text-center text-sm text-[#A0A0A0]">
        {serviceType === 'intro'
          ? 'No payment required for the free intro call.'
          : 'You\'ll be redirected to secure checkout after submitting.'}
      </p>
    </form>
  );
}
