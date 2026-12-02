import {ArrowRight, Phone} from 'lucide-react';
import {BUSINESS_INFO, PageRoute} from '../data/siteContent';
import {NavigationOptions} from '../hooks/useRouter';
import {MathSymbolsField} from './MathSymbolsField';

interface ConversionBannerProps {
  onNavigate: (route: PageRoute, options?: NavigationOptions) => void;
  preselectedSubject?: string;
}

export function ConversionBanner({
  onNavigate,
  preselectedSubject,
}: ConversionBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#244D40] text-[#FAF8F1] py-20 lg:py-24">
      <MathSymbolsField variant="forest" />

      {/* Subtle geometric line art */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 w-96 h-96 text-[#FAF8F1]/8"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="100" cy="100" r="82" stroke="currentColor" strokeWidth="1" />
        <polygon points="100,24 166,138 34,138" stroke="currentColor" strokeWidth="1" />
        <line x1="100" y1="18" x2="100" y2="182" stroke="currentColor" strokeWidth="0.75" />
      </svg>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D99B61] mb-4">
          Kingsbury, London NW9
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] font-semibold text-[#FAF8F1] mb-5">
          Let&apos;s Help Your Child Take the Next Step.
        </h2>
        <p className="text-base sm:text-lg text-[#FAF8F1]/85 leading-relaxed max-w-2xl mx-auto mb-9">
          Every learning journey starts with a conversation. Tell us what your child needs help
          with, and let&apos;s explore the possibilities together.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() =>
              onNavigate(
                '/contact',
                preselectedSubject ? {preselectedSubject} : undefined
              )
            }
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#D99B61] text-[#192D43] font-semibold text-sm hover:bg-[#e3aa75] active:scale-[0.99] transition-all duration-150 whitespace-nowrap cursor-pointer"
          >
            <span>Enquire Now</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <a
            href={BUSINESS_INFO.phoneHref}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg border border-[#FAF8F1]/35 text-[#FAF8F1] font-semibold text-sm hover:bg-[#FAF8F1]/10 transition-colors duration-150 whitespace-nowrap tabular-nums"
          >
            <Phone className="w-4 h-4 text-[#D99B61]" aria-hidden="true" />
            <span>Call Us · {BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
