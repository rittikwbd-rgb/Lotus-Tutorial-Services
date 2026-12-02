import {AnimatePresence, motion} from 'motion/react';
import {ChevronLeft, ChevronRight, Quote} from 'lucide-react';
import {useState} from 'react';
import {TESTIMONIAL_SLOTS} from '../data/siteContent';

export function TestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIAL_SLOTS.length) % TESTIMONIAL_SLOTS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIAL_SLOTS.length);
  };

  return (
    <section className="py-20 lg:py-24 bg-[#DCE8DD]/35 border-y border-[#244D40]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#244D40] mb-3">
              Parent &amp; Student Feedback
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#192D43]">
              Voices From Families We Support
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#303735]/80 max-w-2xl">
              Verified parent and student reflections will appear here once approved for
              publication by the families and business owner.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous feedback card"
              className="w-11 h-11 rounded-lg border border-[#244D40]/20 bg-[#FAF8F1] text-[#244D40] flex items-center justify-center hover:bg-[#244D40] hover:text-[#FAF8F1] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next feedback card"
              className="w-11 h-11 rounded-lg border border-[#244D40]/20 bg-[#FAF8F1] text-[#244D40] flex items-center justify-center hover:bg-[#244D40] hover:text-[#FAF8F1] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Desktop 3-column grid showing all three slots with active spotlight */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6">
          {TESTIMONIAL_SLOTS.map((slot, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <article
                key={slot.id}
                onClick={() => setActiveIndex(idx)}
                className={`p-8 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[250px] ${
                  isSelected
                    ? 'bg-[#FAF8F1] border-[#244D40]/35 shadow-sm'
                    : 'bg-[#FAF8F1]/80 border-[#244D40]/12 hover:border-[#244D40]/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <Quote className="w-5 h-5 text-[#D99B61]" aria-hidden="true" />
                    <span className="text-xs font-medium text-[#303735]/65 tabular-nums">
                      {slot.categoryLabel}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#192D43] mb-3">
                    {slot.statusLabel}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#303735]/75">
                    {slot.placeholderNote}
                  </p>
                </div>

                <div className="pt-5 mt-6 border-t border-[#244D40]/10 text-xs text-[#244D40]/80">
                  {slot.attributionPlaceholder}
                </div>
              </article>
            );
          })}
        </div>

        {/* Mobile/Tablet Interactive Slider */}
        <div className="lg:hidden">
          <AnimatePresence mode="wait">
            <motion.article
              key={TESTIMONIAL_SLOTS[activeIndex].id}
              initial={{opacity: 0, x: 16}}
              animate={{opacity: 1, x: 0}}
              exit={{opacity: 0, x: -16}}
              transition={{duration: 0.2}}
              className="p-7 rounded-xl border border-[#244D40]/20 bg-[#FAF8F1] flex flex-col justify-between min-h-[230px]"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <Quote className="w-5 h-5 text-[#D99B61]" aria-hidden="true" />
                  <span className="text-xs font-medium text-[#303735]/65 tabular-nums">
                    {TESTIMONIAL_SLOTS[activeIndex].categoryLabel}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#192D43] mb-3">
                  {TESTIMONIAL_SLOTS[activeIndex].statusLabel}
                </h3>
                <p className="text-sm leading-relaxed text-[#303735]/75">
                  {TESTIMONIAL_SLOTS[activeIndex].placeholderNote}
                </p>
              </div>
              <div className="pt-4 mt-5 border-t border-[#244D40]/10 text-xs text-[#244D40]/80">
                {TESTIMONIAL_SLOTS[activeIndex].attributionPlaceholder}
              </div>
            </motion.article>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-2 mt-5">
            {TESTIMONIAL_SLOTS.map((slot, idx) => (
              <button
                key={slot.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${slot.categoryLabel}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex ? 'w-7 bg-[#244D40]' : 'w-2 bg-[#244D40]/25'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
