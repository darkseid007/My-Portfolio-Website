'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactEnquirySchema, ContactEnquiryInput } from '@/lib/validation';
import { CheckCircle2, Loader2 } from 'lucide-react';

export function ContactForm() {
  const [serverStatus, setServerStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactEnquiryInput>({
    resolver: zodResolver(contactEnquirySchema),
    defaultValues: {
      projectType: 'Website Development',
      estimatedBudget: '$1,000 – $3,000',
      expectedTimeline: '1–2 months',
      website: '',
    },
  });

  const onSubmit = async (data: ContactEnquiryInput) => {
    setServerStatus('idle');
    setServerMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok || !json.ok) {
        setServerStatus('error');
        setServerMessage(json.message || 'Something went wrong. Please try again.');
        return;
      }

      setServerStatus('success');
      setServerMessage(json.message);
      reset();
    } catch {
      setServerStatus('error');
      setServerMessage('Network error. Please check your connection and try again.');
    }
  };

  if (serverStatus === 'success') {
    return (
      <div className="border border-[#3B6E4C]/30 bg-[#FFFFFF] p-8 space-y-4">
        <div className="flex items-center gap-3 text-[#3B6E4C]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          <h3 className="font-serif text-3xl text-[#171717]">Enquiry received</h3>
        </div>
        <p className="text-sm sm:text-base text-[#77756F]">{serverMessage}</p>
        <button
          type="button"
          onClick={() => setServerStatus('idle')}
          className="border border-[#171717] px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-[#171717] hover:bg-[#171717] hover:text-[#F5F4F0] transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border border-[#E3E0D9] bg-[#FFFFFF] p-6 sm:p-10 space-y-6"
    >
      {/* Honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className="block font-mono text-xs uppercase tracking-widest text-[#171717]">
            Name *
          </label>
          <input
            id="name"
            type="text"
            {...register('name')}
            className="w-full border border-[#E3E0D9] bg-[#F5F4F0]/50 px-4 py-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
            placeholder="Your full name"
          />
          {errors.name && (
            <p className="text-xs text-[#C66A45]" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="block font-mono text-xs uppercase tracking-widest text-[#171717]">
            Email *
          </label>
          <input
            id="email"
            type="email"
            {...register('email')}
            className="w-full border border-[#E3E0D9] bg-[#F5F4F0]/50 px-4 py-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
            placeholder="you@company.com"
          />
          {errors.email && (
            <p className="text-xs text-[#C66A45]" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="company" className="block font-mono text-xs uppercase tracking-widest text-[#171717]">
            Company or Brand
          </label>
          <input
            id="company"
            type="text"
            {...register('company')}
            className="w-full border border-[#E3E0D9] bg-[#F5F4F0]/50 px-4 py-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
            placeholder="Optional"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="projectType" className="block font-mono text-xs uppercase tracking-widest text-[#171717]">
            Project Type *
          </label>
          <select
            id="projectType"
            {...register('projectType')}
            className="w-full border border-[#E3E0D9] bg-[#F5F4F0]/50 px-4 py-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
          >
            <option value="Website Development">Website Development</option>
            <option value="Full-Stack Web Application">Full-Stack Web Application</option>
            <option value="Landing Page">Landing Page</option>
            <option value="SaaS Development">SaaS Development</option>
            <option value="AI Integration">AI Integration</option>
            <option value="Internship / Role">Internship / Role</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="estimatedBudget" className="block font-mono text-xs uppercase tracking-widest text-[#171717]">
            Estimated Budget *
          </label>
          <select
            id="estimatedBudget"
            {...register('estimatedBudget')}
            className="w-full border border-[#E3E0D9] bg-[#F5F4F0]/50 px-4 py-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
          >
            <option value="Under $1,000">Under $1,000</option>
            <option value="$1,000 – $3,000">$1,000 – $3,000</option>
            <option value="$3,000 – $7,000">$3,000 – $7,000</option>
            <option value="$7,000+">$7,000+</option>
            <option value="Not applicable / Discussing role">Not applicable / Discussing role</option>
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="expectedTimeline" className="block font-mono text-xs uppercase tracking-widest text-[#171717]">
            Expected Timeline *
          </label>
          <select
            id="expectedTimeline"
            {...register('expectedTimeline')}
            className="w-full border border-[#E3E0D9] bg-[#F5F4F0]/50 px-4 py-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
          >
            <option value="2–4 weeks">2–4 weeks</option>
            <option value="1–2 months">1–2 months</option>
            <option value="2–3 months">2–3 months</option>
            <option value="Flexible">Flexible</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="projectDescription" className="block font-mono text-xs uppercase tracking-widest text-[#171717]">
          Project Description *
        </label>
        <textarea
          id="projectDescription"
          rows={5}
          {...register('projectDescription')}
          className="w-full border border-[#E3E0D9] bg-[#F5F4F0]/50 px-4 py-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
          placeholder="Tell me about your goals, scope, or the role you're hiring for..."
        />
        {errors.projectDescription && (
          <p className="text-xs text-[#C66A45]" role="alert">
            {errors.projectDescription.message}
          </p>
        )}
      </div>

      {serverStatus === 'error' && (
        <div className="border border-[#C66A45] bg-[#C66A45]/10 px-4 py-3 text-sm text-[#171717]" role="alert">
          {serverMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 bg-[#171717] px-8 py-4 font-mono text-xs uppercase tracking-widest text-[#F5F4F0] transition-colors hover:bg-[#C66A45] disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending enquiry...</span>
          </>
        ) : (
          <span>Send project enquiry</span>
        )}
      </button>
    </form>
  );
}
