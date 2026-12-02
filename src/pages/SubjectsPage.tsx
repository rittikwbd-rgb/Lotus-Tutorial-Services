import {ArrowRight, Check} from 'lucide-react';
import {useEffect, useState} from 'react';
import {ConversionBanner} from '../components/ConversionBanner';
import {ResilientImage} from '../components/ResilientImage';
import {PageRoute, SUBJECTS_DATA, SubjectSlug} from '../data/siteContent';
import {NavigationOptions} from '../hooks/useRouter';

interface SubjectsPageProps {
  initialSubject?: string | null;
  onNavigate: (route: PageRoute, options?: NavigationOptions) => void;
}

export function SubjectsPage({initialSubject, onNavigate}: SubjectsPageProps) {
  const validInitial = SUBJECTS_DATA.some((s) => s.slug === initialSubject)
    ? (initialSubject as SubjectSlug)
    : 'mathematics';

  const [activeSubject, setActiveSubject] = useState<SubjectSlug>(validInitial);

  useEffect(() => {
    if (
      initialSubject === 'mathematics' ||
      initialSubject === 'english' ||
      initialSubject === 'science'
    ) {
      setActiveSubject(initialSubject);
    }
  }, [initialSubject]);

  const current =
    SUBJECTS_DATA.find((item) => item.slug === activeSubject) || SUBJECTS_DATA[0];

  return (
    <div>
      {/* Header + Interactive Subject Navigation Menu */}
      <section className="py-16 lg:py-20 bg-[#FAF8F1] border-b border-[#244D40]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#244D40] mb-3">
              Curriculum &amp; Tuition Subjects · Kingsbury NW9
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#192D43] leading-[1.1]">
              Our Subjects
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#303735]/85 leading-relaxed">
              Structured academic support with Mathematics at the core, complemented by English
              and Science tuition tailored to each student&apos;s pace.
            </p>
          </div>

          {/* Interactive Subject Navigation Menu */}
          <div
            role="tablist"
            aria-label="Subject selection"
            className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#DCE8DD]/55 border border-[#244D40]/12"
          >
            {SUBJECTS_DATA.map((subj) => {
              const isSelected = subj.slug === activeSubject;
              return (
                <button
                  key={subj.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSubject(subj.slug)}
                  className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-[#244D40] text-[#FAF8F1] shadow-sm'
                      : 'text-[#192D43] hover:bg-[#FAF8F1]/75'
                  }`}
                >
                  {subj.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Subject Deep-Dive */}
      <section className="py-16 lg:py-22 bg-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Visual & Quick Action */}
            <div className="lg:col-span-5 space-y-6">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#244D40]/12">
                <ResilientImage
                  src={current.image}
                  alt={current.imageAlt}
                  eager
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                  fallbackTitle={current.name}
                />
              </div>

              <div className="p-6 rounded-xl border border-[#244D40]/12 bg-white/80 space-y-4">
                <div>
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#244D40] mb-1.5">
                    Suitable Age &amp; Academic Levels
                  </h2>
                  <p className="text-sm text-[#303735]/80 leading-relaxed">
                    {current.editableAgeLevelPlaceholder}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#244D40]/10">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#244D40] mb-1.5">
                    Curriculum Coverage Note
                  </h2>
                  <p className="text-sm text-[#303735]/80 leading-relaxed">
                    {current.editableCurriculumPlaceholder}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Structured Subject Breakdown */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D99B61] mb-2">
                  {current.name} Tuition
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#192D43] mb-4">
                  {current.headline}
                </h2>
                <p className="text-base leading-relaxed text-[#303735]/88">
                  {current.introduction}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl border border-[#244D40]/12 bg-[#DCE8DD]/25">
                  <h3 className="font-serif text-xl font-semibold text-[#192D43] mb-4">
                    Learning Objectives
                  </h3>
                  <ul className="space-y-3">
                    {current.learningObjectives.map((obj) => (
                      <li
                        key={obj}
                        className="flex items-start gap-2.5 text-sm text-[#303735]/85 leading-relaxed"
                      >
                        <Check
                          className="w-4 h-4 text-[#244D40] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 rounded-xl border border-[#244D40]/12 bg-white/75">
                  <h3 className="font-serif text-xl font-semibold text-[#192D43] mb-4">
                    Skills Students Develop
                  </h3>
                  <ul className="space-y-3">
                    {current.skillsDeveloped.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-start gap-2.5 text-sm text-[#303735]/85 leading-relaxed"
                      >
                        <Check
                          className="w-4 h-4 text-[#D99B61] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6 rounded-xl border border-[#244D40]/12 bg-white/80">
                <h3 className="font-serif text-xl font-semibold text-[#192D43] mb-4">
                  Areas of Academic Support
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {current.areasOfSupport.map((area) => (
                    <div
                      key={area}
                      className="flex items-start gap-2.5 text-sm text-[#303735]/85"
                    >
                      <span
                        aria-hidden="true"
                        className="text-[#244D40] font-semibold mt-0.5"
                      >
                        ·
                      </span>
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/contact', {preselectedSubject: current.name})
                  }
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#244D40] text-[#FAF8F1] text-sm font-semibold hover:bg-[#192D43] transition-colors cursor-pointer"
                >
                  <span>Enquire About {current.name} Tuition</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                {current.slug === 'mathematics' && (
                  <button
                    type="button"
                    onClick={() => onNavigate('/mathematics-tuition')}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-[#244D40]/25 text-[#192D43] text-sm font-semibold hover:bg-[#DCE8DD]/40 transition-colors cursor-pointer"
                  >
                    <span>View Dedicated Mathematics Page</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Summary Grid of All Three Subjects */}
      <section className="py-16 bg-[#DCE8DD]/30 border-t border-[#244D40]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#192D43] mb-8">
            Quick Subject Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SUBJECTS_DATA.map((subj) => (
              <div
                key={subj.slug}
                className="p-6 rounded-xl bg-[#FAF8F1] border border-[#244D40]/12 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#192D43] mb-2">
                    {subj.name}
                  </h3>
                  <p className="text-sm text-[#303735]/80 leading-relaxed mb-4">
                    {subj.cardDescription}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveSubject(subj.slug);
                    window.scrollTo({top: 0, behavior: 'smooth'});
                  }}
                  className="text-left text-sm font-semibold text-[#244D40] hover:text-[#192D43] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Inspect {subj.name} Details</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ConversionBanner onNavigate={onNavigate} preselectedSubject={current.name} />
    </div>
  );
}
