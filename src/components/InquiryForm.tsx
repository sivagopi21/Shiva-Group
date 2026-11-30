import { useEffect, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl, type ServiceName } from '../data/siteData';

const SERVICE_OPTIONS: ServiceName[] = [
  'Design & Marketing',
  'Real Estate & Interiors',
  'Study Abroad',
  'Education Loans',
];

interface InquiryFormProps {
  defaultService?: ServiceName;
  defaultSubTopic?: string;
  submitLabel?: string;
  compact?: boolean;
  showContactAlternatives?: boolean;
  onSubmitted?: (referenceId: string) => void;
}

interface SubmissionSuccess {
  referenceId: string;
  service: string;
  message: string;
}

export function InquiryForm({
  defaultService = 'Design & Marketing',
  defaultSubTopic = '',
  submitLabel = 'Send Your Inquiry',
  compact = false,
  showContactAlternatives = true,
  onSubmitted,
}: InquiryFormProps) {
  const location = useLocation();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<ServiceName>(defaultService);
  const [requirement, setRequirement] = useState('');
  const [consent, setConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  useEffect(() => {
    setService(defaultService);
  }, [defaultService]);

  useEffect(() => {
    if (defaultSubTopic) {
      setRequirement((prev) =>
        prev.trim().length === 0 ? `Interested in ${defaultSubTopic}. ` : prev
      );
    }
  }, [defaultSubTopic]);

  const validateClient = () => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) errors.fullName = 'Please enter your full name.';
    if (!/^[+\d][\d\s()-]{6,20}$/.test(phone.trim())) errors.phone = 'Please enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) errors.email = 'Please enter a valid email address.';
    if (requirement.trim().length < 10) {
      errors.requirement = 'Please share a few details about your requirement (minimum 10 characters).';
    }
    if (!consent) errors.consent = 'Please confirm that SHIVA GROUP may contact you regarding this inquiry.';
    return errors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorBanner(null);

    const localErrors = validateClient();
    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    const fallbackStaticConfirm = () => {
      const refId = `SG-${Math.random().toString(16).slice(2, 8).toUpperCase()}`;
      setSuccess({
        referenceId: refId,
        service,
        message:
          'Your inquiry summary is ready. Click below to send it directly to SHIVA GROUP via WhatsApp or Email for an immediate response.',
      });
      onSubmitted?.(refId);
    };

    try {
      const apiPath = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/api/inquiries`;
      const response = await fetch(apiPath, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          service,
          subTopic: defaultSubTopic,
          requirement: requirement.trim(),
          consent,
          sourcePage: location.pathname,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        fallbackStaticConfirm();
        return;
      }

      const data = await response.json();
      if (!response.ok) {
        if (response.status === 404 || response.status === 405) {
          fallbackStaticConfirm();
          return;
        }
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setErrorBanner(data?.error || 'Could not submit your inquiry. Please check your details and try again.');
        return;
      }

      setSuccess({
        referenceId: data.referenceId,
        service: data.service,
        message: data.message,
      });
      onSubmitted?.(data.referenceId);
    } catch {
      fallbackStaticConfirm();
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setRequirement('');
    setConsent(true);
    setFieldErrors({});
    setErrorBanner(null);
    setSuccess(null);
  };

  if (success) {
    const emailSubject = encodeURIComponent(`[${success.referenceId}] ${success.service} Inquiry — ${fullName.trim()}`);
    const emailBody = encodeURIComponent(
      `Reference ID: ${success.referenceId}\nName: ${fullName.trim()}\nPhone: ${phone.trim()}\nEmail: ${email.trim()}\nService: ${success.service}\n\nRequirement:\n${requirement.trim()}`
    );

    return (
      <div className="shiva-glass-card rounded-2xl p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#164A9C]" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#258BEE]">Inquiry Received</p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-[#0B1F46]">
              Thank you, {fullName.trim().split(' ')[0]}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">{success.message}</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-[#164A9C]/12 bg-[#EAF3FF]/65 p-4 sm:grid-cols-2">
          <div>
            <p className="text-xs text-[#64748B]">Reference ID</p>
            <p className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#0B1F46]">
              {success.referenceId}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#64748B]">Selected Vertical</p>
            <p className="mt-0.5 text-sm font-semibold text-[#0B1F46]">{success.service}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={buildWhatsAppUrl(
              success.service,
              `Reference ID: ${success.referenceId}. Name: ${fullName.trim()}, Phone: ${phone.trim()}, Email: ${email.trim()}. ${requirement.trim()}`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="shiva-gradient-btn inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Send on WhatsApp</span>
          </a>
          <a
            href={`mailto:${SITE_CONFIG.email}?subject=${emailSubject}&body=${emailBody}`}
            className="inline-flex items-center gap-2 rounded-lg border border-[#164A9C]/20 bg-white px-4 py-2.5 text-sm font-medium text-[#164A9C] transition-colors hover:bg-[#EAF3FF]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Send via Email</span>
          </a>
          <button
            type="button"
            onClick={resetForm}
            className="rounded-lg border border-[#164A9C]/20 bg-white px-4 py-2.5 text-sm font-medium text-[#0B1F46] transition-colors hover:bg-[#EAF3FF]"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`shiva-glass-card rounded-2xl ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'}`}
    >
      {errorBanner && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-[#164A9C]/30 bg-[#EAF3FF] px-4 py-3 text-sm font-medium text-[#0B1F46]"
        >
          {errorBanner}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiry-name" className="block text-xs font-semibold text-[#0B1F46]">
            Full Name
          </label>
          <input
            id="inquiry-name"
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-lg border border-[#164A9C]/20 bg-white px-3.5 py-2.5 text-sm text-[#0B1F46] placeholder:text-[#94A3B8] focus:border-[#258BEE] focus:outline-none focus:ring-2 focus:ring-[#258BEE]/20"
            required
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs font-medium text-[#164A9C]">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="inquiry-phone" className="block text-xs font-semibold text-[#0B1F46]">
            Phone Number
          </label>
          <input
            id="inquiry-phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 95814 25197"
            className="mt-1.5 w-full rounded-lg border border-[#164A9C]/20 bg-white px-3.5 py-2.5 text-sm text-[#0B1F46] placeholder:text-[#94A3B8] focus:border-[#258BEE] focus:outline-none focus:ring-2 focus:ring-[#258BEE]/20"
            required
          />
          {fieldErrors.phone && (
            <p className="mt-1 text-xs font-medium text-[#164A9C]">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="inquiry-email" className="block text-xs font-semibold text-[#0B1F46]">
            Email Address
          </label>
          <input
            id="inquiry-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="yourname@gmail.com"
            className="mt-1.5 w-full rounded-lg border border-[#164A9C]/20 bg-white px-3.5 py-2.5 text-sm text-[#0B1F46] placeholder:text-[#94A3B8] focus:border-[#258BEE] focus:outline-none focus:ring-2 focus:ring-[#258BEE]/20"
            required
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs font-medium text-[#164A9C]">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="inquiry-service" className="block text-xs font-semibold text-[#0B1F46]">
            Service Required
          </label>
          <select
            id="inquiry-service"
            value={service}
            onChange={(e) => setService(e.target.value as ServiceName)}
            className="mt-1.5 w-full rounded-lg border border-[#164A9C]/20 bg-white px-3.5 py-2.5 text-sm text-[#0B1F46] focus:border-[#258BEE] focus:outline-none focus:ring-2 focus:ring-[#258BEE]/20"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.service && (
            <p className="mt-1 text-xs font-medium text-[#164A9C]">{fieldErrors.service}</p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="inquiry-requirement" className="block text-xs font-semibold text-[#0B1F46]">
          Your Requirement
        </label>
        <textarea
          id="inquiry-requirement"
          rows={compact ? 3 : 4}
          value={requirement}
          onChange={(e) => setRequirement(e.target.value)}
          placeholder="Tell us about your project, property preference, study destination or financing need..."
          className="mt-1.5 w-full resize-y rounded-lg border border-[#164A9C]/20 bg-white px-3.5 py-2.5 text-sm text-[#0B1F46] placeholder:text-[#94A3B8] focus:border-[#258BEE] focus:outline-none focus:ring-2 focus:ring-[#258BEE]/20"
          required
        />
        {fieldErrors.requirement && (
          <p className="mt-1 text-xs font-medium text-[#164A9C]">{fieldErrors.requirement}</p>
        )}
      </div>

      <div className="mt-4">
        <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#475569]">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-[#164A9C]/30 text-[#164A9C] focus:ring-[#258BEE]"
          />
          <span>
            I consent to be contacted by SHIVA GROUP via phone, email or WhatsApp regarding this inquiry.
          </span>
        </label>
        {fieldErrors.consent && (
          <p className="mt-1 text-xs font-medium text-[#164A9C]">{fieldErrors.consent}</p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="shiva-gradient-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap disabled:opacity-60"
        >
          <span>{submitting ? 'Submitting...' : submitLabel}</span>
          {!submitting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        </button>

        <a
          href={buildWhatsAppUrl(service)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#164A9C]/20 bg-white px-4 py-2.5 text-sm font-medium text-[#164A9C] whitespace-nowrap transition-colors hover:bg-[#EAF3FF]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp Us</span>
        </a>
      </div>

      {showContactAlternatives && (
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#164A9C]/10 pt-5 text-xs font-medium text-[#475569]">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#164A9C]"
          >
            <Phone className="h-3.5 w-3.5 text-[#258BEE]" aria-hidden="true" />
            <span>Call Us</span>
            <span className="text-[#64748B] tabular-nums">({SITE_CONFIG.phoneDisplay})</span>
          </a>
          <a
            href={SITE_CONFIG.emailHref}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#164A9C]"
          >
            <Mail className="h-3.5 w-3.5 text-[#258BEE]" aria-hidden="true" />
            <span>Email Us</span>
            <span className="text-[#64748B]">({SITE_CONFIG.email})</span>
          </a>
        </div>
      )}
    </form>
  );
}
