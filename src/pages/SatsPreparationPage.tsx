import {ArrowRight, Check} from 'lucide-react';
import {useState} from 'react';
import {ConversionBanner} from '../components/ConversionBanner';
import {ResilientImage} from '../components/ResilientImage';
import {GENERATED_IMAGES, PageRoute, SATS_FEATURES} from '../data/siteContent';
import {NavigationOptions} from '../hooks/useRouter';

interface SatsPreparationPageProps {
  onNavigate: (route: PageRoute, options?: NavigationOptions) => void;
}

export function SatsPreparationPage({onNavigate}: SatsPreparationPageProps) {
  const [selectedId, setSelectedId] = useState<string>(SATS_FEATURES[0].id);
  const selectedBlock =
    SATS_FEATURES.find((item) => item.id === selectedId) || SATS_FEATURES[0];

  return (
    <div>
      {/* Hero */}
      <section className="py-16 lg:py-22 bg-[#192D43] text-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D99B61]">
                Year 6 SATs Preparation · Kingsbury, London NW9
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#FAF8F1] leading-[1.1]">
                Helping Your Child Feel More Confident About SATs.
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#FAF8F1]/85">
                Build stronger foundations, revisit important concepts and develop the
                confidence to approach assessments with a clearer understanding—without
                unnecessary exam anxiety or rigid cramming.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/contact', {
                      preselectedSubject: 'Year 6 SATs Preparation',
                    })
                  }
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#D99B61] text-[#192D43] text-sm font-semibold hover:bg-[#e3aa75] transition-colors cursor-pointer"
                >
                  <span>Enquire About SATs Preparation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/mathematics-tuition')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-[#FAF8F1]/25 text-[#FAF8F1] text-sm font-semibold hover:bg-[#FAF8F1]/10 transition-colors cursor-pointer"
                >
                  <span>Explore Maths Tuition</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#FAF8F1]/15">
                <ResilientImage
                  src={GENERATED_IMAGES.satsDesk}
                  alt="Organised Year 6 SATs revision table with mathematics practice papers and geometry notes"
                  eager
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                  fallbackTitle="Year 6 SATs Preparation"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Interactive SATs Pillars */}
      <section className="py-20 lg:py-24 bg-[#FAF8F1] border-b border-[#244D40]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#244D40] mb-3">
              Structured Support
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#192D43]">
              Four Ways Preparation Builds Calm Readiness
            </h2>
            <p className="mt-3 text-base text-[#303735]/82">
              Select any focus area below to read how sessions support Year 6 students step by
              step.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SATS_FEATURES.map((item) => {
                const isActive = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    aria-pressed={isActive}
                    className={`text-left p-6 rounded-xl border transition-all duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-[#244D40] text-[#FAF8F1] border-[#244D40] shadow-sm'
                        : 'bg-white/80 text-[#192D43] border-[#244D40]/15 hover:border-[#244D40]/35'
                    }`}
                  >
                    <span
                      className={`block text-xs font-semibold tabular-nums mb-2 ${
                        isActive ? 'text-[#D99B61]' : 'text-[#244D40]'
                      }`}
                    >
                      {item.number}
                    </span>
                    <h3 className="font-serif text-xl font-semibold mb-2">{item.title}</h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        isActive ? 'text-[#FAF8F1]/85' : 'text-[#303735]/80'
                      }`}
                    >
                      {item.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 p-8 rounded-2xl bg-[#DCE8DD]/40 border border-[#244D40]/15 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#244D40]">
                Focus Area {selectedBlock.number}
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#192D43]">
                {selectedBlock.title}
              </h3>
              <p className="text-base leading-relaxed text-[#303735]/88">
                {selectedBlock.expandedDetail}
              </p>
              <div className="pt-4 border-t border-[#244D40]/12">
                <p className="text-xs text-[#303735]/75 leading-relaxed">
                  Note: Lotus Tutorial Services focuses on genuine conceptual understanding and
                  calm readiness rather than promising specific examination scores or grades.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Arithmetic & Reasoning Coverage + Editable Schedule */}
      <section className="py-20 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-serif text-3xl font-semibold text-[#192D43]">
              Supporting Both Arithmetic and Reasoning
            </h2>
            <p className="text-base leading-relaxed text-[#303735]/85">
              Year 6 assessments ask students not only to calculate accurately, but also to
              interpret worded contexts, explain steps, and stay composed across multi-part
              questions.
            </p>
            <ul className="space-y-3 pt-2">
              {[
                'Calm revision of core arithmetic operations, fractions, decimals, and percentages.',
                'Step-by-step strategies for reading and unpacking worded reasoning problems.',
                'Gentle habit-building around checking answers and setting work out clearly.',
                'Supportive guidance tailored to where your child currently feels most hesitant.',
              ].map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#303735]/85"
                >
                  <Check
                    className="w-4 h-4 text-[#244D40] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 p-7 rounded-2xl border border-[#244D40]/12 bg-white/80 space-y-4">
            <h3 className="font-serif text-xl font-semibold text-[#192D43]">
              Session Schedule &amp; Format (Editable)
            </h3>
            <p className="text-sm text-[#303735]/82 leading-relaxed">
              [Editable: Confirm whether Year 6 SATs sessions are delivered one-to-one or in
              small groups, term-time schedules, and fee details with the business owner.]
            </p>
            <p className="text-sm text-[#303735]/82 leading-relaxed">
              [Editable: Confirm whether Year 6 English SATs comprehension and SPaG support is
              bundled alongside Mathematics.]
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() =>
                  onNavigate('/contact', {
                    preselectedSubject: 'Year 6 SATs Preparation',
                  })
                }
                className="w-full py-3 px-5 rounded-lg bg-[#244D40] text-[#FAF8F1] text-sm font-semibold hover:bg-[#192D43] transition-colors cursor-pointer"
              >
                Ask About Current Year 6 Availability
              </button>
            </div>
          </div>
        </div>
      </section>

      <ConversionBanner
        onNavigate={onNavigate}
        preselectedSubject="Year 6 SATs Preparation"
      />
    </div>
  );
}
