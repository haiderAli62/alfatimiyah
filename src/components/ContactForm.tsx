import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Copy, Info, Mail, Send } from 'lucide-react';
import {
  submitProjectInquiry,
  type InquirySubmissionResult,
  type ProjectInquiryPayload,
} from '../utilities/inquirySubmission';
import { COMPANY_INFO } from '../utilities/servicesData';
import { Button } from './Button';

const SERVICE_OPTIONS = [
  'Website Development',
  'SEO',
  'AEO',
  'Social Media Management',
  'Custom Software Solutions',
  'AI Services',
  'Other',
];

type FieldErrors = Partial<Record<keyof ProjectInquiryPayload, string>>;

const INITIAL_VALUES: ProjectInquiryPayload = {
  fullName: '',
  businessEmail: '',
  phoneNumber: '',
  companyName: '',
  serviceInterestedIn: 'Website Development',
  projectBudget: '',
  projectDetails: '',
};

function validateFields(values: ProjectInquiryPayload): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.businessEmail.trim()) {
    errors.businessEmail = 'Please enter your business email address.';
  } else if (!emailRegex.test(values.businessEmail.trim())) {
    errors.businessEmail = 'Please enter a valid email address.';
  }

  const phoneDigits = values.phoneNumber.replace(/[^\d]/g, '');
  if (!values.phoneNumber.trim()) {
    errors.phoneNumber = 'Please enter a phone number.';
  } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phoneNumber = 'Please enter a valid phone number (7 to 15 digits).';
  }

  if (!values.serviceInterestedIn.trim()) {
    errors.serviceInterestedIn = 'Please select a service.';
  }

  if (!values.projectDetails.trim() || values.projectDetails.trim().length < 15) {
    errors.projectDetails = 'Please share at least a brief overview of your project (15+ characters).';
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<ProjectInquiryPayload>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<InquirySubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (field: keyof ProjectInquiryPayload, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (result) {
      setResult(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateFields(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setResult(null);
      return;
    }

    setIsSubmitting(true);
    setResult(null);
    const submission = await submitProjectInquiry(values);
    setResult(submission);
    setIsSubmitting(false);

    if (submission.status === 'delivered') {
      setValues(INITIAL_VALUES);
    }
  };

  const handleCopySummary = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputBaseClass =
    'w-full rounded-xl bg-[#080B18] border px-4 py-3 text-sm text-white placeholder:text-[#71717A] transition-colors focus:outline-none focus:border-[#22D3EE]';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl bg-[#10162A] border border-white/12 p-6 sm:p-10 space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* 1. Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-white mb-2">
            Full Name <span className="text-[#22D3EE]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={values.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            className={`${inputBaseClass} ${
              errors.fullName ? 'border-red-400' : 'border-white/12'
            }`}
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-xs text-red-300 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        {/* 2. Business Email */}
        <div>
          <label htmlFor="businessEmail" className="block text-sm font-medium text-white mb-2">
            Business Email <span className="text-[#22D3EE]">*</span>
          </label>
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            required
            autoComplete="email"
            placeholder="name@company.com"
            value={values.businessEmail}
            onChange={(e) => handleChange('businessEmail', e.target.value)}
            aria-invalid={Boolean(errors.businessEmail)}
            aria-describedby={errors.businessEmail ? 'businessEmail-error' : undefined}
            className={`${inputBaseClass} ${
              errors.businessEmail ? 'border-red-400' : 'border-white/12'
            }`}
          />
          {errors.businessEmail && (
            <p id="businessEmail-error" className="mt-1.5 text-xs text-red-300 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.businessEmail}</span>
            </p>
          )}
        </div>

        {/* 3. Phone Number */}
        <div>
          <label htmlFor="phoneNumber" className="block text-sm font-medium text-white mb-2">
            Phone Number <span className="text-[#22D3EE]">*</span>
          </label>
          <input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+1 555 010 2030"
            value={values.phoneNumber}
            onChange={(e) => handleChange('phoneNumber', e.target.value)}
            aria-invalid={Boolean(errors.phoneNumber)}
            aria-describedby={errors.phoneNumber ? 'phoneNumber-error' : undefined}
            className={`${inputBaseClass} ${
              errors.phoneNumber ? 'border-red-400' : 'border-white/12'
            }`}
          />
          {errors.phoneNumber && (
            <p id="phoneNumber-error" className="mt-1.5 text-xs text-red-300 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phoneNumber}</span>
            </p>
          )}
        </div>

        {/* 4. Company Name (Optional) */}
        <div>
          <label htmlFor="companyName" className="block text-sm font-medium text-white mb-2">
            Company Name <span className="text-xs text-[#A1A1AA] font-normal">(Optional)</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            placeholder="Your organization"
            value={values.companyName}
            onChange={(e) => handleChange('companyName', e.target.value)}
            className={`${inputBaseClass} border-white/12`}
          />
        </div>

        {/* 5. Service Interested In */}
        <div>
          <label htmlFor="serviceInterestedIn" className="block text-sm font-medium text-white mb-2">
            Service Interested In <span className="text-[#22D3EE]">*</span>
          </label>
          <select
            id="serviceInterestedIn"
            name="serviceInterestedIn"
            value={values.serviceInterestedIn}
            onChange={(e) => handleChange('serviceInterestedIn', e.target.value)}
            className={`${inputBaseClass} border-white/12 cursor-pointer`}
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option} className="bg-[#080B18] text-white">
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* 6. Project Budget (Optional) */}
        <div>
          <label htmlFor="projectBudget" className="block text-sm font-medium text-white mb-2">
            Project Budget <span className="text-xs text-[#A1A1AA] font-normal">(Optional)</span>
          </label>
          <input
            id="projectBudget"
            name="projectBudget"
            type="text"
            placeholder="e.g. $5,000 – $15,000"
            value={values.projectBudget}
            onChange={(e) => handleChange('projectBudget', e.target.value)}
            className={`${inputBaseClass} border-white/12`}
          />
        </div>
      </div>

      {/* 7. Project Details / Message */}
      <div>
        <label htmlFor="projectDetails" className="block text-sm font-medium text-white mb-2">
          Project Details / Message <span className="text-[#22D3EE]">*</span>
        </label>
        <textarea
          id="projectDetails"
          name="projectDetails"
          rows={5}
          required
          placeholder="Describe your objectives, key features, timeline, or questions..."
          value={values.projectDetails}
          onChange={(e) => handleChange('projectDetails', e.target.value)}
          aria-invalid={Boolean(errors.projectDetails)}
          aria-describedby={errors.projectDetails ? 'projectDetails-error' : undefined}
          className={`${inputBaseClass} resize-y ${
            errors.projectDetails ? 'border-red-400' : 'border-white/12'
          }`}
        />
        {errors.projectDetails && (
          <p id="projectDetails-error" className="mt-1.5 text-xs text-red-300 flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.projectDetails}</span>
          </p>
        )}
      </div>

      {/* Feedback Banner */}
      {result?.status === 'delivered' && (
        <div
          role="status"
          className="rounded-2xl bg-emerald-500/10 border border-emerald-400/35 p-4 flex items-start gap-3 text-sm text-emerald-200"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold text-white">Inquiry Submitted</p>
            <p className="mt-1 text-emerald-200/90">
              Thank you for contacting {COMPANY_INFO.name}. Our team will review your project details and respond shortly.
            </p>
          </div>
        </div>
      )}

      {result?.status === 'backend_not_configured' && (
        <div
          role="status"
          className="rounded-2xl bg-[#080B18] border border-[#22D3EE]/40 p-5 space-y-3 text-sm"
        >
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#22D3EE] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-white">
                Inquiry Validated — Direct Email Handoff Ready
              </p>
              <p className="mt-1 text-[#A1A1AA] leading-relaxed">
                Automated CRM/email backend delivery is not yet connected on this frontend deployment (`VITE_INQUIRY_ENDPOINT`). Your inquiry has not been automatically transmitted—use your email client below to send your prepared inquiry directly to{' '}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-[#22D3EE] underline hover:text-white"
                >
                  {COMPANY_INFO.email}
                </a>
                .
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={result.mailtoHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#3B82F6] text-white text-xs font-semibold hover:brightness-110 transition-all"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Open Prepared Email</span>
            </a>

            <button
              type="button"
              onClick={() => handleCopySummary(result.formattedBody)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#10162A] border border-white/15 text-white text-xs font-medium hover:border-[#22D3EE]/50 transition-colors cursor-pointer"
            >
              <Copy className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
              <span>{copied ? 'Copied Inquiry Summary' : 'Copy Inquiry Summary'}</span>
            </button>
          </div>
        </div>
      )}

      {result?.status === 'error' && (
        <div
          role="alert"
          className="rounded-2xl bg-red-500/10 border border-red-400/35 p-4 flex items-start gap-3 text-sm text-red-200"
        >
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold text-white">Submission Error</p>
            <p className="mt-1">{result.message}</p>
          </div>
        </div>
      )}

      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{isSubmitting ? 'Validating...' : 'Send Your Inquiry'}</span>
        </Button>
      </div>
    </form>
  );
}
