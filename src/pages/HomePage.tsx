import {motion, useReducedMotion, useScroll, useTransform} from 'motion/react';
import {ArrowRight, Check, Phone} from 'lucide-react';
import {useRef, useState} from 'react';
import {ApproachTimeline} from '../components/ApproachTimeline';
import {ConversionBanner} from '../components/ConversionBanner';
import {FaqAccordion} from '../components/FaqAccordion';
import {MathSymbolsField} from '../components/MathSymbolsField';
import {ResilientImage} from '../components/ResilientImage';
import {TestimonialsCarousel} from '../components/TestimonialsCarousel';
import {TutorProfileSection} from '../components/TutorProfileSection';
import {
  BUSINESS_INFO,
  GENERATED_IMAGES,
  PageRoute,
  PROPOSED_VALUES,
  SATS_FEATURES,
  SUBJECTS_DATA,
} from '../data/siteContent';
import {NavigationOptions} from '../hooks/useRouter';

interface HomePageProps {
  onNavigate: (route: PageRoute, options?: NavigationOptions) => void;
}

export function HomePage({onNavigate}: HomePageProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeSatsId, setActiveSatsId] = useState<string>(SATS_FEATURES[0].id);

  const {scrollYProgress: heroScroll} = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(heroScroll, [0, 1], [0, 28]);

  const activeSatsFeature =
    SATS_FEATURES.find((item) => item.id === activeSatsId) || SATS_FEATURES[0];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-[#FAF8F1] border-b border-[#244D40]/10"
      >
        <MathSymbolsField variant="hero" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Content */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <motion.p
                initial={prefersReducedMotion ? false : {opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.35}}
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[#244D40] mb-4"
              >
                Kingsbury, London NW9 · Mathematics &amp; Academic Tuition
              </motion.p>

              <motion.h1
                initial={prefersReducedMotion ? false : {opacity: 0, y: 16}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.45, delay: 0.06}}
                className="font-serif text-[clamp(2.35rem,4.3vw,3.75rem)] leading-[1.08] font-semibold text-[#192D43] tracking-tight"
              >
                Helping Young Minds Grow with Confidence.
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : {opacity: 0, y: 16}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.45, delay: 0.14}}
                className="mt-6 text-base sm:text-lg leading-relaxed text-[#303735]/88 max-w-xl"
              >
                Personalised tutoring that makes learning meaningful, builds academic
                confidence and helps every child move forward.
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : {opacity: 0, y: 14}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.4, delay: 0.22}}
                className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('/subjects')}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#244D40] text-[#FAF8F1] text-sm font-semibold hover:bg-[#192D43] active:scale-[0.99] transition-all duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Our Subjects</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-[#244D40]/25 bg-white/70 text-[#192D43] text-sm font-semibold hover:border-[#244D40] hover:bg-[#DCE8DD]/40 transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>Speak to a Tutor</span>
                </button>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : {opacity: 0}}
                animate={{opacity: 1}}
                transition={{duration: 0.4, delay: 0.3}}
                className="mt-9 pt-6 border-t border-[#244D40]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#303735]/80"
              >
                <p className="font-medium text-[#244D40]">
                  Personalised learning. Stronger understanding. Greater confidence.
                </p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#192D43] hover:text-[#244D40] tabular-nums whitespace-nowrap shrink-0"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D99B61]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </motion.div>
            </div>

            {/* Right Split Image with gentle parallax & image mask entrance */}
            <div className="lg:col-span-6 flex">
              <motion.div
                initial={prefersReducedMotion ? false : {opacity: 0, scale: 0.98}}
                animate={{opacity: 1, scale: 1}}
                transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
                style={prefersReducedMotion ? undefined : {y: heroImageY}}
                className="w-full rounded-2xl overflow-hidden border border-[#244D40]/12 shadow-sm min-h-[320px] lg:min-h-[480px]"
              >
                <ResilientImage
                  src={GENERATED_IMAGES.heroTutoring}
                  alt="Tutor guiding a primary-school child through geometry diagrams in a sunlit Kingsbury study room"
                  eager
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                  fallbackTitle="Mathematics & Academic Tuition"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION SECTION */}
      <section className="py-20 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <motion.div
              initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.25}}
              transition={{duration: 0.45}}
              className="lg:col-span-6 order-2 lg:order-1"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#244D40]/12">
                <ResilientImage
                  src={GENERATED_IMAGES.introLearning}
                  alt="Primary-school student working steadily on a mathematics exercise book beside a sunlit window"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                  fallbackTitle="Focused Learning Environment"
                />
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.25}}
              transition={{duration: 0.45, delay: 0.08}}
              className="lg:col-span-6 order-1 lg:order-2 space-y-5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#244D40]">
                Personalised Academic Support
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#192D43] leading-[1.16]">
                Every Child Learns Differently. Every Child Deserves to Shine.
              </h2>
              <p className="text-base leading-relaxed text-[#303735]/85">
                In a busy classroom, even bright and willing students can fall quietly behind
                on a key topic or hesitate to raise their hand when an explanation moves too
                quickly. Every child processes new ideas at their own pace.
              </p>
              <p className="text-base leading-relaxed text-[#303735]/85">
                At Lotus Tutorial Services in Kingsbury, personalised academic support gives
                children the breathing room to ask questions freely, revisit foundational
                concepts until they truly make sense, and step into their next lesson with
                genuine self-assurance.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#244D40] hover:text-[#192D43] transition-colors cursor-pointer group"
                >
                  <span>Discover Our Tutoring Philosophy</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. OUR SUBJECTS SECTION */}
      <section className="py-20 lg:py-24 bg-[#DCE8DD]/35 border-y border-[#244D40]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#244D40] mb-3">
                Core Curriculum Areas
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#192D43]">
                Our Subjects
              </h2>
              <p className="mt-3 text-base text-[#303735]/85 max-w-2xl">
                Focused Mathematics tuition alongside English and Science support in Kingsbury,
                London NW9.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/subjects')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#244D40] hover:text-[#192D43] transition-colors whitespace-nowrap shrink-0 cursor-pointer group"
            >
              <span>Compare All Subjects</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {SUBJECTS_DATA.map((subject, idx) => (
              <motion.article
                key={subject.slug}
                initial={prefersReducedMotion ? false : {opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{duration: 0.4, delay: idx * 0.08}}
                className="group bg-[#FAF8F1] rounded-2xl border border-[#244D40]/12 overflow-hidden flex flex-col hover:border-[#244D40]/35 transition-colors duration-200"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src={subject.image}
                    alt={subject.imageAlt}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    fallbackTitle={subject.name}
                  />
                </div>

                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#D99B61] mb-2">
                      {subject.name}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#192D43] mb-3">
                      {subject.headline}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#303735]/85 mb-5">
                      {subject.cardDescription}
                    </p>

                    <ul className="space-y-2 mb-7 border-t border-[#244D40]/10 pt-5">
                      {subject.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#303735]/85"
                        >
                          <Check
                            className="w-4 h-4 text-[#244D40] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      subject.slug === 'mathematics'
                        ? onNavigate('/mathematics-tuition')
                        : onNavigate('/subjects', {subject: subject.slug})
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#244D40] text-[#FAF8F1] text-sm font-semibold hover:bg-[#192D43] transition-colors cursor-pointer"
                  >
                    <span>{subject.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. YEAR 6 SATS PREPARATION (PROMINENT SECTION) */}
      <section className="py-20 lg:py-26 bg-[#192D43] text-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D99B61]">
                Year 6 SATs Preparation · London NW9
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#FAF8F1] leading-[1.14]">
                Helping Your Child Feel More Confident About SATs.
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#FAF8F1]/82">
                Build stronger foundations, revisit important concepts and develop the
                confidence to approach assessments with a clearer understanding.
              </p>

              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#FAF8F1]/12 mt-4">
                <ResilientImage
                  src={GENERATED_IMAGES.satsDesk}
                  alt="Calm study table prepared for Year 6 SATs preparation with structured practice booklets and geometry notes"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                  fallbackTitle="Year 6 SATs Preparation"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SATS_FEATURES.map((block) => {
                  const isActive = block.id === activeSatsId;
                  return (
                    <button
                      key={block.id}
                      type="button"
                      onClick={() => setActiveSatsId(block.id)}
                      aria-pressed={isActive}
                      className={`text-left p-6 rounded-xl border transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-[#244D40] border-[#D99B61] shadow-sm'
                          : 'bg-[#FAF8F1]/6 border-[#FAF8F1]/14 hover:bg-[#FAF8F1]/10'
                      }`}
                    >
                      <span className="block text-xs font-semibold tabular-nums text-[#D99B61] mb-2">
                        {block.number}
                      </span>
                      <h3 className="font-serif text-lg font-semibold text-[#FAF8F1] mb-1.5">
                        {block.title}
                      </h3>
                      <p className="text-sm text-[#FAF8F1]/80 leading-relaxed">
                        {block.summary}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Expanded guidance for selected SATs focus */}
              <div className="p-6 rounded-xl bg-[#FAF8F1]/8 border border-[#FAF8F1]/15">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D99B61] mb-1.5">
                  Focus Detail · {activeSatsFeature.title}
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-[#FAF8F1]/90">
                  {activeSatsFeature.expandedDetail}
                </p>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/contact', {
                      preselectedSubject: 'Year 6 SATs Preparation',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#D99B61] text-[#192D43] text-sm font-semibold hover:bg-[#e3aa75] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Enquire About SATs Preparation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/year-6-sats-preparation')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-[#FAF8F1]/25 text-[#FAF8F1] text-sm font-semibold hover:bg-[#FAF8F1]/10 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Read SATs Guide</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY LOTUS TUTORIAL SERVICES */}
      <section className="py-20 lg:py-24 bg-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#244D40] mb-3">
              Proposed Brand Values · Subject to Owner Confirmation
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#192D43]">
              Learning Should Build Confidence, Not Pressure.
            </h2>
            <p className="mt-3 text-base text-[#303735]/82">
              These proposed guiding principles reflect how tuition is structured to support
              children calmly and consistently, and can be tailored with the business owner.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#244D40]/12 pt-10">
            {PROPOSED_VALUES.map((value, idx) => (
              <motion.div
                key={value.title}
                initial={prefersReducedMotion ? false : {opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{duration: 0.35, delay: idx * 0.06}}
                className="space-y-3"
              >
                <span className="text-xs font-semibold tabular-nums text-[#D99B61]">
                  {value.number}
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#192D43]">
                  {value.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#303735]/82">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR LEARNING APPROACH TIMELINE */}
      <section className="py-20 lg:py-24 bg-[#DCE8DD]/30 border-y border-[#244D40]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#244D40] mb-3">
                Structured Progression
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#192D43]">
                Our Learning Approach
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/learning-approach')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#244D40] hover:text-[#192D43] transition-colors whitespace-nowrap shrink-0 cursor-pointer group"
            >
              <span>Explore Full Methodology</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>

          <ApproachTimeline />
        </div>
      </section>

      {/* 7. ABOUT THE TUTOR */}
      <TutorProfileSection onNavigate={onNavigate} showAboutLink />

      {/* 8. PARENT AND STUDENT FEEDBACK */}
      <TestimonialsCarousel />

      {/* 9. FAQ ACCORDION */}
      <FaqAccordion />

      {/* 10. FINAL CONVERSION SECTION */}
      <ConversionBanner onNavigate={onNavigate} />
    </div>
  );
}
