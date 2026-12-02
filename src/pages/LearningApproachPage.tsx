import {ArrowRight} from 'lucide-react';
import {ApproachTimeline} from '../components/ApproachTimeline';
import {ConversionBanner} from '../components/ConversionBanner';
import {ResilientImage} from '../components/ResilientImage';
import {GENERATED_IMAGES, PageRoute, PROPOSED_VALUES} from '../data/siteContent';
import {NavigationOptions} from '../hooks/useRouter';

interface LearningApproachPageProps {
  onNavigate: (route: PageRoute, options?: NavigationOptions) => void;
}

export function LearningApproachPage({onNavigate}: LearningApproachPageProps) {
  return (
    <div>
      {/* Header */}
      <section className="py-16 lg:py-22 bg-[#FAF8F1] border-b border-[#244D40]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#244D40]">
                Our Learning Approach · Lotus Tutorial Services
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#192D43] leading-[1.1]">
                Understanding First. Confidence Follows Naturally.
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#303735]/85">
                Children do not gain lasting confidence by rushing through pages of unfamiliar
                worksheets. Our structured four-step approach gives every learner clarity on
                the fundamentals before moving forward.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#244D40] text-[#FAF8F1] text-sm font-semibold hover:bg-[#192D43] transition-colors cursor-pointer"
                >
                  <span>Discuss Your Child&apos;s Learning Needs</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#244D40]/12">
                <ResilientImage
                  src={GENERATED_IMAGES.introLearning}
                  alt="Primary-school student working through structured mathematics exercises in calm daylight"
                  eager
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                  fallbackTitle="Our Learning Approach"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four-Step Timeline */}
      <section className="py-20 lg:py-24 bg-[#DCE8DD]/30 border-b border-[#244D40]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#244D40] mb-3">
              Four-Stage Progression
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#192D43]">
              How Tuition Unfolds Week by Week
            </h2>
          </div>

          <ApproachTimeline />
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="py-20 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#244D40] mb-3">
              Proposed Guiding Principles · Subject to Owner Confirmation
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#192D43]">
              Learning Should Build Confidence, Not Pressure.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {PROPOSED_VALUES.map((val) => (
              <div
                key={val.number}
                className="p-8 rounded-2xl bg-white/80 border border-[#244D40]/12 space-y-2.5"
              >
                <span className="text-xs font-semibold tabular-nums text-[#D99B61]">
                  {val.number}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-[#192D43]">
                  {val.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#303735]/85">
                  {val.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 rounded-xl border border-[#244D40]/12 bg-[#DCE8DD]/35 text-sm text-[#303735]/85">
            <strong className="text-[#192D43] font-semibold">
              Editable Session Structure:
            </strong>{' '}
            [Editable: Insert verified details on lesson duration, homework expectations, and
            parent feedback cadence once confirmed with Gaurang Morjaria.]
          </div>
        </div>
      </section>

      <ConversionBanner onNavigate={onNavigate} />
    </div>
  );
}
