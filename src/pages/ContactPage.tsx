import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {FormEvent, useEffect, useState} from 'react';
import {BUSINESS_INFO} from '../data/siteContent';

interface ContactPageProps {
  preselectedSubject?: string | null;
}

interface EnquiryFormState {
  parentName: string;
  parentEmail: string;
  contactNumber: string;
  studentAge: string;
  schoolYear: string;
  subjectSupport: string;
  learningRequirements: string;
  preferredContact: 'Phone' | 'Email' | 'Either';
  additionalMessage: string;
}

type FormErrors = Partial<Record<keyof EnquiryFormState, string>>;

const SUBJECT_OPTIONS = [
  'Mathematics',
  'Year 6 SATs Preparation',
  'English',
  'Science',
  'Mathematics & English',
  'Multiple Subjects / Unsure',
];

const YEAR_OPTIONS = [
  'Year 3',
  'Year 4',
  'Year 5',
  'Year 6',
  'Year 7',
  'Year 8',
  'Year 9',
  'Other / Prefer to discuss',
];

export function ContactPage({preselectedSubject}: ContactPageProps) {
  const [form, setForm] = useState<EnquiryFormState>({
    parentName: '',
    parentEmail: '',
    contactNumber: '',
    studentAge: '',
    schoolYear: '',
    subjectSupport: preselectedSubject || 'Mathematics',
    learningRequirements: '',
    preferredContact: 'Either',
    additionalMessage: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<EnquiryFormState | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (preselectedSubject) {
      setForm((prev) => ({...prev, subjectSupport: preselectedSubject}));
    }
  }, [preselectedSubject]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.parentName.trim()) {
      nextErrors.parentName = "Please enter the parent or guardian's full name.";
    }
    if (!form.parentEmail.trim()) {
      nextErrors.parentEmail = 'Please enter an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.parentEmail.trim())) {
      nextErrors.parentEmail = 'Please enter a valid email address.';
    }
    if (!form.contactNumber.trim()) {
      nextErrors.contactNumber = 'Please enter a contact telephone number.';
    } else if (form.contactNumber.replace(/[^\d+]/g, '').length < 7) {
      nextErrors.contactNumber = 'Please enter a valid telephone number.';
    }
    if (!form.studentAge.trim()) {
      nextErrors.studentAge = "Please enter the student's age.";
    } else {
      const ageNum = Number(form.studentAge);
      if (Number.isNaN(ageNum) || ageNum < 4 || ageNum > 19) {
        nextErrors.studentAge = 'Please enter an age between 4 and 19.';
      }
    }
    if (!form.schoolYear.trim()) {
      nextErrors.schoolYear = 'Please select your child’s current school year.';
    }
    if (!form.subjectSupport.trim()) {
      nextErrors.subjectSupport = 'Please select the subject requiring support.';
    }
    if (!form.learningRequirements.trim()) {
      nextErrors.learningRequirements =
        'Please share a brief note on what your child needs help with.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Structured payload prepared for future Email / CRM / Supabase integration
    const integrationPayload = {
      ...form,
      submittedAtIso: new Date().toISOString(),
      source: 'Lotus Tutorial Services Website',
    };

    // Stored in state only; never claims remote delivery without a connected backend
    setSubmittedPayload(integrationPayload);
  };

  const buildMailtoHref = (data: EnquiryFormState) => {
    const subject = encodeURIComponent(
      `Tuition Enquiry — ${data.subjectSupport} (${data.schoolYear})`
    );
    const body = encodeURIComponent(
      [
        `Parent Name: ${data.parentName}`,
        `Parent Email: ${data.parentEmail}`,
        `Contact Number: ${data.contactNumber}`,
        `Preferred Contact Method: ${data.preferredContact}`,
        `Student Age: ${data.studentAge}`,
        `Current School Year: ${data.schoolYear}`,
        `Subject Requiring Support: ${data.subjectSupport}`,
        `Learning Requirements: ${data.learningRequirements}`,
        data.additionalMessage ? `Additional Message: ${data.additionalMessage}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `${BUSINESS_INFO.emailHref}?subject=${subject}&body=${body}`;
  };

  const handleCopySummary = async () => {
    if (!submittedPayload) return;
    const summaryText = [
      `Lotus Tutorial Services — Tuition Enquiry`,
      `Parent: ${submittedPayload.parentName}`,
      `Email: ${submittedPayload.parentEmail}`,
      `Phone: ${submittedPayload.contactNumber} (Preferred: ${submittedPayload.preferredContact})`,
      `Student Age / Year: ${submittedPayload.studentAge} · ${submittedPayload.schoolYear}`,
      `Subject: ${submittedPayload.subjectSupport}`,
      `Requirements: ${submittedPayload.learningRequirements}`,
      submittedPayload.additionalMessage
        ? `Additional Notes: ${submittedPayload.additionalMessage}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  const resetForm = () => {
    setSubmittedPayload(null);
    setCopiedSummary(false);
    setForm({
      parentName: '',
      parentEmail: '',
      contactNumber: '',
      studentAge: '',
      schoolYear: '',
      subjectSupport: 'Mathematics',
      learningRequirements: '',
      preferredContact: 'Either',
      additionalMessage: '',
    });
  };

  return (
    <div className="bg-[#FAF8F1] py-16 lg:py-22">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#244D40] mb-3">
            Contact &amp; Enquiries · Kingsbury, London NW9
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#192D43] leading-[1.1]">
            Start a Conversation About Your Child&apos;s Learning.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#303735]/85 leading-relaxed">
            Share a few details about your child&apos;s current school year and where they
            would benefit from support, or reach out directly by phone or email.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Details & Map Placeholder */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-2xl bg-[#244D40] text-[#FAF8F1] space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-semibold mb-1">
                  {BUSINESS_INFO.name}
                </h2>
                <p className="text-sm text-[#FAF8F1]/80">
                  Primary Contact: {BUSINESS_INFO.contactPerson}
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#D99B61] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <address className="not-italic leading-relaxed text-[#FAF8F1]/90">
                    {BUSINESS_INFO.streetAddress}
                    <br />
                    London {BUSINESS_INFO.postcode}
                    <br />
                    {BUSINESS_INFO.country}
                  </address>
                </div>

                <div className="flex items-center gap-3.5">
                  <Phone className="w-5 h-5 text-[#D99B61] shrink-0" aria-hidden="true" />
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-semibold tabular-nums hover:text-[#D99B61] transition-colors"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3.5">
                  <Mail className="w-5 h-5 text-[#D99B61] shrink-0" aria-hidden="true" />
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="font-semibold hover:text-[#D99B61] transition-colors break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-[#FAF8F1]/15 text-xs text-[#FAF8F1]/75 leading-relaxed">
                Fees, availability, and session formats are confirmed directly with parents
                when you enquire.
              </div>
            </div>

            {/* Google Maps Embed Placeholder Card */}
            <div className="rounded-2xl border border-[#244D40]/15 bg-white/85 overflow-hidden">
              <div className="relative h-56 bg-gradient-to-br from-[#DCE8DD]/75 via-[#FAF8F1] to-[#E5ECE6] p-6 flex flex-col justify-between">
                {/* Architectural street-grid placeholder lines */}
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full text-[#244D40]/12"
                  viewBox="0 0 400 220"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path d="M0 60 L400 85" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M0 145 L400 125" stroke="currentColor" strokeWidth="1" />
                  <path d="M120 0 L150 220" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M275 0 L240 220" stroke="currentColor" strokeWidth="1" />
                  <circle cx="205" cy="108" r="24" stroke="currentColor" strokeWidth="1" />
                </svg>

                <div className="relative flex items-center justify-between text-xs text-[#244D40]">
                  <span className="font-semibold">Google Maps Embed Placeholder</span>
                  <span className="tabular-nums font-medium">NW9 0PA</span>
                </div>

                <div className="relative flex flex-col items-center text-center my-auto">
                  <div className="w-11 h-11 rounded-full bg-[#244D40] text-[#FAF8F1] flex items-center justify-center shadow-sm mb-2">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="font-serif text-base font-semibold text-[#192D43]">
                    {BUSINESS_INFO.streetAddress}
                  </p>
                  <p className="text-xs text-[#303735]/75">
                    Kingsbury, London {BUSINESS_INFO.postcode}
                  </p>
                </div>

                <div className="relative flex justify-end">
                  <a
                    href={BUSINESS_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#244D40] hover:text-[#192D43] bg-[#FAF8F1]/90 px-3 py-1.5 rounded-md border border-[#244D40]/15 transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-10 rounded-2xl bg-white border border-[#244D40]/12 shadow-sm">
              {submittedPayload ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#DCE8DD] text-[#244D40] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#192D43]">
                        Enquiry Prepared &amp; Validated
                      </h2>
                      <p className="mt-2 text-sm sm:text-base text-[#303735]/85 leading-relaxed">
                        Thank you, {submittedPayload.parentName}. Your enquiry details have been
                        checked and formatted for{' '}
                        <span className="font-semibold text-[#192D43]">
                          {BUSINESS_INFO.name}
                        </span>
                        .
                      </p>
                    </div>
                  </div>

                  {/* Honest disclosure when no backend is connected */}
                  <div className="p-5 rounded-xl bg-[#FAF8F1] border border-[#D99B61]/45 text-sm text-[#303735]/90 leading-relaxed">
                    <strong className="text-[#192D43] font-semibold">
                      Important Notice (Preview Mode):
                    </strong>{' '}
                    Because this demonstration website is not yet connected to a live email or
                    database backend, this form has <strong>not</strong> automatically
                    transmitted your enquiry to a server. To send your enquiry right now,
                    please click <em>Send via Email App</em> below or call{' '}
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="font-semibold text-[#244D40] underline"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                    .
                  </div>

                  {/* Summary Preview */}
                  <div className="p-5 rounded-xl bg-[#DCE8DD]/30 border border-[#244D40]/12 text-sm space-y-2 text-[#303735]">
                    <p>
                      <span className="font-semibold text-[#192D43]">Subject:</span>{' '}
                      {submittedPayload.subjectSupport} ({submittedPayload.schoolYear}, Age{' '}
                      {submittedPayload.studentAge})
                    </p>
                    <p>
                      <span className="font-semibold text-[#192D43]">Contact:</span>{' '}
                      {submittedPayload.parentEmail} · {submittedPayload.contactNumber}{' '}
                      (Preferred: {submittedPayload.preferredContact})
                    </p>
                    <p>
                      <span className="font-semibold text-[#192D43]">Requirements:</span>{' '}
                      {submittedPayload.learningRequirements}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={buildMailtoHref(submittedPayload)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#244D40] text-[#FAF8F1] text-sm font-semibold hover:bg-[#192D43] transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Send via Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#244D40]/25 text-[#192D43] text-sm font-semibold hover:bg-[#DCE8DD]/40 transition-colors cursor-pointer"
                    >
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>{copiedSummary ? 'Copied Summary' : 'Copy Enquiry Summary'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="text-sm font-semibold text-[#244D40] hover:underline px-2 py-2 cursor-pointer"
                    >
                      Edit or Submit Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#192D43]">
                      Tuition Enquiry Form
                    </h2>
                    <p className="text-sm text-[#303735]/75 mt-1">
                      Fields marked with * are required so we can respond meaningfully.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Parent Full Name */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="parentName"
                        className="block text-sm font-semibold text-[#192D43] mb-1.5"
                      >
                        Parent&apos;s Full Name *
                      </label>
                      <input
                        id="parentName"
                        type="text"
                        required
                        value={form.parentName}
                        onChange={(e) => setForm({...form, parentName: e.target.value})}
                        placeholder="e.g. Priya Patel"
                        className="w-full px-4 py-3 rounded-lg border border-[#244D40]/20 bg-[#FAF8F1]/60 text-sm text-[#303735] focus:border-[#244D40] focus:bg-white transition-colors"
                      />
                      {errors.parentName && (
                        <p className="mt-1.5 text-xs font-medium text-[#9e3322]">
                          {errors.parentName}
                        </p>
                      )}
                    </div>

                    {/* Parent Email */}
                    <div>
                      <label
                        htmlFor="parentEmail"
                        className="block text-sm font-semibold text-[#192D43] mb-1.5"
                      >
                        Parent&apos;s Email Address *
                      </label>
                      <input
                        id="parentEmail"
                        type="email"
                        required
                        value={form.parentEmail}
                        onChange={(e) => setForm({...form, parentEmail: e.target.value})}
                        placeholder="name@example.com"
                        className="w-full px-4 py-3 rounded-lg border border-[#244D40]/20 bg-[#FAF8F1]/60 text-sm text-[#303735] focus:border-[#244D40] focus:bg-white transition-colors"
                      />
                      {errors.parentEmail && (
                        <p className="mt-1.5 text-xs font-medium text-[#9e3322]">
                          {errors.parentEmail}
                        </p>
                      )}
                    </div>

                    {/* Contact Number */}
                    <div>
                      <label
                        htmlFor="contactNumber"
                        className="block text-sm font-semibold text-[#192D43] mb-1.5"
                      >
                        Contact Number *
                      </label>
                      <input
                        id="contactNumber"
                        type="tel"
                        required
                        value={form.contactNumber}
                        onChange={(e) => setForm({...form, contactNumber: e.target.value})}
                        placeholder="+44 7..."
                        className="w-full px-4 py-3 rounded-lg border border-[#244D40]/20 bg-[#FAF8F1]/60 text-sm text-[#303735] tabular-nums focus:border-[#244D40] focus:bg-white transition-colors"
                      />
                      {errors.contactNumber && (
                        <p className="mt-1.5 text-xs font-medium text-[#9e3322]">
                          {errors.contactNumber}
                        </p>
                      )}
                    </div>

                    {/* Student Age */}
                    <div>
                      <label
                        htmlFor="studentAge"
                        className="block text-sm font-semibold text-[#192D43] mb-1.5"
                      >
                        Student&apos;s Age *
                      </label>
                      <input
                        id="studentAge"
                        type="number"
                        min={4}
                        max={19}
                        required
                        value={form.studentAge}
                        onChange={(e) => setForm({...form, studentAge: e.target.value})}
                        placeholder="e.g. 10"
                        className="w-full px-4 py-3 rounded-lg border border-[#244D40]/20 bg-[#FAF8F1]/60 text-sm text-[#303735] tabular-nums focus:border-[#244D40] focus:bg-white transition-colors"
                      />
                      {errors.studentAge && (
                        <p className="mt-1.5 text-xs font-medium text-[#9e3322]">
                          {errors.studentAge}
                        </p>
                      )}
                    </div>

                    {/* Current School Year */}
                    <div>
                      <label
                        htmlFor="schoolYear"
                        className="block text-sm font-semibold text-[#192D43] mb-1.5"
                      >
                        Current School Year *
                      </label>
                      <select
                        id="schoolYear"
                        required
                        value={form.schoolYear}
                        onChange={(e) => setForm({...form, schoolYear: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg border border-[#244D40]/20 bg-[#FAF8F1]/60 text-sm text-[#303735] focus:border-[#244D40] focus:bg-white transition-colors"
                      >
                        <option value="">Select school year</option>
                        {YEAR_OPTIONS.map((yr) => (
                          <option key={yr} value={yr}>
                            {yr}
                          </option>
                        ))}
                      </select>
                      {errors.schoolYear && (
                        <p className="mt-1.5 text-xs font-medium text-[#9e3322]">
                          {errors.schoolYear}
                        </p>
                      )}
                    </div>

                    {/* Subject Requiring Support */}
                    <div>
                      <label
                        htmlFor="subjectSupport"
                        className="block text-sm font-semibold text-[#192D43] mb-1.5"
                      >
                        Subject Requiring Support *
                      </label>
                      <select
                        id="subjectSupport"
                        required
                        value={form.subjectSupport}
                        onChange={(e) =>
                          setForm({...form, subjectSupport: e.target.value})
                        }
                        className="w-full px-4 py-3 rounded-lg border border-[#244D40]/20 bg-[#FAF8F1]/60 text-sm text-[#303735] focus:border-[#244D40] focus:bg-white transition-colors"
                      >
                        {SUBJECT_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.subjectSupport && (
                        <p className="mt-1.5 text-xs font-medium text-[#9e3322]">
                          {errors.subjectSupport}
                        </p>
                      )}
                    </div>

                    {/* Preferred Contact Method */}
                    <div>
                      <span className="block text-sm font-semibold text-[#192D43] mb-1.5">
                        Preferred Contact Method *
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {(['Phone', 'Email', 'Either'] as const).map((method) => {
                          const active = form.preferredContact === method;
                          return (
                            <button
                              key={method}
                              type="button"
                              onClick={() =>
                                setForm({...form, preferredContact: method})
                              }
                              aria-pressed={active}
                              className={`py-2.5 px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#244D40] text-[#FAF8F1] border-[#244D40]'
                                  : 'bg-[#FAF8F1]/70 text-[#303735] border-[#244D40]/20 hover:border-[#244D40]/40'
                              }`}
                            >
                              {method}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Learning Requirements */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="learningRequirements"
                        className="block text-sm font-semibold text-[#192D43] mb-1.5"
                      >
                        Learning Requirements *
                      </label>
                      <textarea
                        id="learningRequirements"
                        rows={3}
                        required
                        value={form.learningRequirements}
                        onChange={(e) =>
                          setForm({...form, learningRequirements: e.target.value})
                        }
                        placeholder="Tell us which topics or confidence areas your child would benefit from working on..."
                        className="w-full px-4 py-3 rounded-lg border border-[#244D40]/20 bg-[#FAF8F1]/60 text-sm text-[#303735] focus:border-[#244D40] focus:bg-white transition-colors"
                      />
                      {errors.learningRequirements && (
                        <p className="mt-1.5 text-xs font-medium text-[#9e3322]">
                          {errors.learningRequirements}
                        </p>
                      )}
                    </div>

                    {/* Additional Message */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="additionalMessage"
                        className="block text-sm font-semibold text-[#192D43] mb-1.5"
                      >
                        Additional Message (Optional)
                      </label>
                      <textarea
                        id="additionalMessage"
                        rows={2}
                        value={form.additionalMessage}
                        onChange={(e) =>
                          setForm({...form, additionalMessage: e.target.value})
                        }
                        placeholder="Preferred days/times or any helpful context..."
                        className="w-full px-4 py-3 rounded-lg border border-[#244D40]/20 bg-[#FAF8F1]/60 text-sm text-[#303735] focus:border-[#244D40] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#244D40] text-[#FAF8F1] text-sm font-semibold hover:bg-[#192D43] active:scale-[0.99] transition-all cursor-pointer"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Review &amp; Prepare Enquiry</span>
                    </button>
                    <p className="text-xs text-[#303735]/65">
                      Ready for Email / CRM / Supabase integration.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
