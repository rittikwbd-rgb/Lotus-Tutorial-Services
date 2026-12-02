import {ArrowRight} from 'lucide-react';
import {ConversionBanner} from '../components/ConversionBanner';
import {ResilientImage} from '../components/ResilientImage';
import {TutorProfileSection} from '../components/TutorProfileSection';
import {BUSINESS_INFO, GENERATED_IMAGES, PageRoute} from '../data/siteContent';
import {NavigationOptions} from '../hooks/useRouter';

interface AboutPageProps {
  onNavigate: (route: PageRoute, options?: NavigationOptions) => void;
}

const ABOUT_PILLARS = [
  {
    number: '01',
    title: 'Teaching Philosophy',
    copy: 'Children make lasting academic progress when concepts are explained clearly, without hurry or embarrassment. Rather than encouraging rote memorisation, we focus on helping students understand why each step makes sense.',
  },
  {
    number: '02',
    title: 'Personalised Learning Approach',
    copy: 'No two students arrive with identical gaps or strengths. Tuition adapts to the pace, examples, and practice questions each child needs—giving quiet learners space to ask questions and confident learners structured stretch.',
  },
  {
    number: '03',
    title: 'Steady Academic Development',
    copy: 'By strengthening core numeracy, reading comprehension, and scientific reasoning early, students carry stronger working habits back into their everyday school lessons.',
  },
  {
    number: '04',
    title: 'Transparent Parent Communication',
    copy: 'Parents deserve clarity on how their child is settling in and which areas are being reinforced. We prioritise straightforward communication with families around learning priorities and next steps.',
  },
];

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div>
      {/* Page Hero */}
      <section className="py-16 lg:py-22 bg-[#FAF8F1] border-b border-[#244D40]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#244D40]">
                About Us · {BUSINESS_INFO.locality}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#192D43] leading-[1.1]">
                Thoughtful Tuition Built Around Clarity and Trust.
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#303735]/85">
                Lotus Tutorial Services is an independent tutoring practice based in Kingsbury,
                London NW9, dedicated to helping children strengthen their academic foundations,
                build self-belief, and develop a positive relationship with learning.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#244D40] text-[#FAF8F1] text-sm font-semibold hover:bg-[#192D43] transition-colors cursor-pointer"
                >
                  <span>Arrange an Initial Conversation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/subjects')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[#244D40]/25 text-[#192D43] text-sm font-semibold hover:bg-[#DCE8DD]/40 transition-colors cursor-pointer"
                >
                  <span>Explore Subjects</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#244D40]/12">
                <ResilientImage
                  src={GENERATED_IMAGES.heroTutoring}
                  alt="One-to-one tutoring session at a wooden study table in Kingsbury, London"
                  eager
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                  fallbackTitle="Lotus Tutorial Services"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alternating Pillars */}
      <section className="py-20 lg:py-24 bg-[#DCE8DD]/30 border-b border-[#244D40]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#244D40] mb-3">
              How We Work With Families
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#192D43]">
              Academic Care Without Classroom Pressure
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {ABOUT_PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className="p-8 rounded-2xl bg-[#FAF8F1] border border-[#244D40]/12 space-y-3"
              >
                <span className="text-xs font-semibold tabular-nums text-[#D99B61]">
                  {pillar.number}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-[#192D43]">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#303735]/85">
                  {pillar.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Split: Study Environment */}
      <section className="py-20 lg:py-24 bg-[#FAF8F1] border-b border-[#244D40]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#244D40]/12">
                <ResilientImage
                  src={GENERATED_IMAGES.introLearning}
                  alt="Primary-school student focused on an open workbook in calm natural daylight"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                  fallbackTitle="Calm Academic Focus"
                />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#244D40]">
                Rooted in Kingsbury, NW9
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#192D43]">
                Local Support for North West London Families
              </h2>
              <p className="text-base leading-relaxed text-[#303735]/85">
                Located on Highfield Avenue in Kingsbury (NW9 0PA), Lotus Tutorial Services
                offers families a steady, approachable alternative to crowded tuition centres.
                Our primary educational focus is Mathematics and Year 6 SATs preparation,
                alongside academic support in English and Science.
              </p>
              <div className="p-5 rounded-xl border border-[#244D40]/12 bg-white/75 text-sm text-[#303735]/80">
                <strong className="text-[#192D43] font-semibold">Editable Details:</strong>{' '}
                Specific session formats (individual or small group), available time slots, and
                fee structures are shared directly upon enquiry and can be added here once
                confirmed by the business owner.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tutor Profile */}
      <TutorProfileSection onNavigate={onNavigate} showAboutLink={false} />

      <ConversionBanner onNavigate={onNavigate} />
    </div>
  );
}
