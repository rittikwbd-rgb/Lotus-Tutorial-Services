import {AnimatePresence, motion, useScroll} from 'motion/react';
import {Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {PageRoute} from '../data/siteContent';
import {NavigationOptions} from '../hooks/useRouter';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, options?: NavigationOptions) => void;
}

const NAV_ITEMS: {label: string; route: PageRoute}[] = [
  {label: 'Home', route: '/'},
  {label: 'About', route: '/about'},
  {label: 'Subjects', route: '/subjects'},
  {label: 'SATs Preparation', route: '/year-6-sats-preparation'},
  {label: 'Our Approach', route: '/learning-approach'},
  {label: 'Contact', route: '/contact'},
];

export function Navbar({currentRoute, onNavigate}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const {scrollYProgress} = useScroll();

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  const handleLinkClick = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F1]/95 backdrop-blur-md border-b border-[#244D40]/12">
      {/* Subtle 2px scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px] bg-[#D99B61] origin-left"
        style={{scaleX: scrollYProgress}}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#244D40] whitespace-nowrap shrink-0 hover:opacity-85 transition-opacity"
        >
          Lotus Tutorial Services
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-medium text-[#303735]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentRoute === item.route ||
              (item.route === '/subjects' && currentRoute === '/mathematics-tuition');

            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#244D40] font-semibold'
                    : 'text-[#303735]/80 hover:text-[#244D40]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#D99B61]"
                    transition={{duration: 0.2}}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('/contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#FAF8F1] bg-[#244D40] rounded-lg hover:bg-[#192D43] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Enquire Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#244D40]/15 text-[#244D40] hover:bg-[#DCE8DD]/50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.18}}
            className="lg:hidden border-t border-[#244D40]/12 bg-[#FAF8F1] px-4 py-5 shadow-lg"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <a
                    key={item.route}
                    href={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.route);
                    }}
                    className={`px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#DCE8DD]/60 text-[#244D40] font-semibold'
                        : 'text-[#303735] hover:bg-[#DCE8DD]/35'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="/mathematics-tuition"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/mathematics-tuition');
                }}
                className={`px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                  currentRoute === '/mathematics-tuition'
                    ? 'bg-[#DCE8DD]/60 text-[#244D40] font-semibold'
                    : 'text-[#303735] hover:bg-[#DCE8DD]/35'
                }`}
              >
                Mathematics Tuition
              </a>
              <div className="pt-3 mt-2 border-t border-[#244D40]/10">
                <button
                  type="button"
                  onClick={() => handleLinkClick('/contact')}
                  className="w-full py-3 px-5 text-sm font-semibold text-[#FAF8F1] bg-[#244D40] rounded-lg hover:bg-[#192D43] transition-colors cursor-pointer"
                >
                  Enquire Now
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
