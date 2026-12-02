import {ArrowRight, Check} from 'lucide-react';
import {ApproachTimeline} from '../components/ApproachTimeline';
import {ConversionBanner} from '../components/ConversionBanner';
import {ResilientImage} from '../components/ResilientImage';
import {GENERATED_IMAGES, PageRoute, SUBJECTS_DATA} from '../data/siteContent';
import {NavigationOptions} from '../hooks/useRouter';

interface MathematicsPageProps {
  onNavigate: (route: PageRoute, options?: NavigationOptions) => void;
}

const MATHS_MODULES = [
  {
    number: '01',
    title: 'Number Sense & Core Arithmetic',
    description:
      'Building reliable fluency with place value, mental strategies, written four-operation methods, and checking habits.',
  },
  {
    number: '02',
    title: 'Fractions, Decimals & Percentages',
    description:
      'Making sense of equivalence, visual representations, and real-world proportions without relying on memorised tricks.',
  },
  {
    number: '03',
    title: 'Worded Reasoning & Problem Solving',
    description:
      'Teaching students how to break multi-step questions down calmly, identify relevant information, and show clear working.',
  },
  {
    number: '04',
    title: 'Geometry, Measurement & Early Algebra',
    description:
      'Developing spatial intuition with angles, area, perimeter, coordinates, sequences, and introductory algebraic thinking.',
  },
];

export function MathematicsPage({onNavigate}: MathematicsPageProps) {
  const mathsData = SUBJECTS_DATA[0];

  return (
    <div>
      {/* Hero */}
      <section className="py-16 lg:py-22 bg-[#FAF8F1] border-b border-[#244D40]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#244D40]">
                Maths Tuition Kingsbury · London NW9
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#192D43] leading-[1.1]">
                Making Mathematics Make Sense.
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#303735]/85">
                {mathsData.introduction}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/contact', {preselectedSubject: 'Mathematics'})
                  }
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#244D40] text-[#FAF8F1] text-sm font-semibold hover:bg-[#192D43] transition-colors cursor-pointer"
                >
                  <span>Enquire About Maths Tuition</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/year-6-sats-preparation')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-[#244D40]/25 text-[#192D43] text-sm font-semibold hover:bg-[#DCE8DD]/40 transition-colors cursor-pointer"
                >
                  <span>Year 6 SATs Maths Prep</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#244D40]/12">
                <ResilientImage
                  src={GENERATED_IMAGES.mathematics}
                  alt={mathsData.imageAlt}
                  eager
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                  fallbackTitle="Mathematics Tuition"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Mathematical Focus */}
      <section className="py-20 lg:py-24 bg-[#DCE8DD]/30 border-b border-[#244D40]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#244D40] mb-3">
              Key Foundations
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#192D43]">
              Where Focused Maths Tuition Helps Most
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MATHS_MODULES.map((mod) => (
              <div
                key={mod.number}
                className="p-7 rounded-2xl bg-[#FAF8F1] border border-[#244D40]/12 space-y-2.5"
              >
                <span className="text-xs font-semibold tabular-nums text-[#D99B61]">
                  {mod.number}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-[#192D43]">
                  {mod.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#303735]/85">
                  {mod.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Objectives & Editable Scope */}
      <section className="py-20 lg:py-24 bg-[#FAF8F1] border-b border-[#244D40]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-serif text-3xl font-semibold text-[#192D43]">
              What Students Build Over Time
            </h2>
            <ul className="space-y-4">
              {mathsData.learningObjectives.map((obj) => (
                <li
                  key={obj}
                  className="flex items-start gap-3 text-base text-[#303735]/88 leading-relaxed"
                >
                  <Check
                    className="w-5 h-5 text-[#244D40] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 p-7 rounded-2xl border border-[#244D40]/12 bg-white/80 space-y-5">
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#244D40] mb-2">
                Age Groups &amp; Levels (Editable)
              </h3>
              <p className="text-sm text-[#303735]/82 leading-relaxed">
                {mathsData.editableAgeLevelPlaceholder}
              </p>
            </div>
            <div className="pt-4 border-t border-[#244D40]/10">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#244D40] mb-2">
                Fees, Class Size &amp; Schedule (Editable)
              </h3>
              <p className="text-sm text-[#303735]/82 leading-relaxed">
                [Editable: Session duration, individual or small-group options, and weekly
                timetable slots are confirmed directly upon enquiry.]
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Approach */}
      <section className="py-20 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#244D40] mb-3">
              Step by Step
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#192D43]">
              How Each Student Progresses
            </h2>
          </div>
          <ApproachTimeline />
        </div>
      </section>

      <ConversionBanner onNavigate={onNavigate} preselectedSubject="Mathematics" />
    </div>
  );
}
