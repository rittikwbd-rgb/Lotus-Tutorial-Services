import {motion, useScroll, useSpring} from 'motion/react';
import {useRef} from 'react';
import {LEARNING_APPROACH_STEPS} from '../data/siteContent';

export function ApproachTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const {scrollYProgress} = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScale = useSpring(scrollYProgress, {stiffness: 120, damping: 24});

  return (
    <div ref={containerRef} className="relative">
      {/* Desktop horizontal connecting track */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-7 left-0 right-0 h-[1px] bg-[#244D40]/15"
      />
      <motion.div
        aria-hidden="true"
        style={{scaleX: lineScale}}
        className="hidden lg:block absolute top-7 left-0 right-0 h-[2px] bg-[#D99B61] origin-left"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative">
        {LEARNING_APPROACH_STEPS.map((item, idx) => (
          <motion.div
            key={item.step}
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.35, delay: idx * 0.08}}
            className="relative flex flex-col"
          >
            <div className="flex items-center gap-4 mb-5">
              <div className="w-14 h-14 rounded-xl bg-[#244D40] text-[#FAF8F1] font-serif text-xl font-semibold flex items-center justify-center tabular-nums shadow-sm relative z-10 border border-[#FAF8F1]">
                {item.step}
              </div>
              <span className="lg:hidden h-[1px] flex-1 bg-[#244D40]/15" aria-hidden="true" />
            </div>

            <h3 className="font-serif text-xl font-semibold text-[#192D43] mb-2">
              {item.title}
            </h3>
            <p className="text-sm font-medium text-[#244D40] mb-2.5 leading-relaxed">
              {item.summary}
            </p>
            <p className="text-sm text-[#303735]/80 leading-relaxed">
              {item.detail}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
