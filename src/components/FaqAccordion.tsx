import {AnimatePresence, motion} from 'motion/react';
import {ChevronDown} from 'lucide-react';
import {useState} from 'react';
import {FAQ_ITEMS} from '../data/siteContent';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section className="py-20 lg:py-24 bg-[#FAF8F1]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#244D40] mb-3">
            Parent Questions
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#192D43]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-[#303735]/80 max-w-2xl">
            Clear answers to help parents understand how Lotus Tutorial Services works in
            Kingsbury, London NW9.
          </p>
        </div>

        <div className="divide-y divide-[#244D40]/12 border-y border-[#244D40]/12">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id} className="py-1">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="w-full py-5 flex items-center justify-between gap-6 text-left group cursor-pointer"
                >
                  <span className="font-serif text-lg sm:text-xl font-medium text-[#192D43] group-hover:text-[#244D40] transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#244D40] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{opacity: 0, height: 0}}
                      animate={{opacity: 1, height: 'auto'}}
                      exit={{opacity: 0, height: 0}}
                      transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-8 text-[15px] leading-relaxed text-[#303735]/85">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
