import {Mail, MapPin, Phone} from 'lucide-react';
import {BUSINESS_INFO, PageRoute} from '../data/siteContent';
import {NavigationOptions} from '../hooks/useRouter';

interface FooterProps {
  onNavigate: (route: PageRoute, options?: NavigationOptions) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNav = (route: PageRoute) => {
    onNavigate(route);
  };

  return (
    <footer className="bg-[#192D43] text-[#FAF8F1] border-t border-[#FAF8F1]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#FAF8F1]/12">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/');
              }}
              className="font-serif text-2xl font-semibold tracking-tight text-[#FAF8F1] inline-block"
            >
              Lotus Tutorial Services
            </a>
            <p className="text-sm leading-relaxed text-[#FAF8F1]/78 max-w-sm">
              Independent academic tuition in Kingsbury, London NW9. Helping children build
              stronger foundations in Mathematics, Year 6 SATs preparation, English, and Science.
            </p>
            <p className="text-xs text-[#D99B61] font-medium">
              {BUSINESS_INFO.localAreas}
            </p>
          </div>

          {/* Pages Navigation */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-6">
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#FAF8F1]/60 mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  {label: 'Home', route: '/' as PageRoute},
                  {label: 'About Us', route: '/about' as PageRoute},
                  {label: 'Our Subjects', route: '/subjects' as PageRoute},
                  {label: 'Learning Approach', route: '/learning-approach' as PageRoute},
                ].map((link) => (
                  <li key={link.route}>
                    <a
                      href={link.route}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(link.route);
                      }}
                      className="text-[#FAF8F1]/82 hover:text-[#D99B61] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#FAF8F1]/60 mb-4">
                Tuition Focus
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  {label: 'Mathematics Tuition', route: '/mathematics-tuition' as PageRoute},
                  {label: 'Year 6 SATs Prep', route: '/year-6-sats-preparation' as PageRoute},
                  {label: 'English & Science', route: '/subjects' as PageRoute},
                  {label: 'Contact & Enquire', route: '/contact' as PageRoute},
                ].map((link, idx) => (
                  <li key={`${link.route}-${idx}`}>
                    <a
                      href={link.route}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(link.route);
                      }}
                      className="text-[#FAF8F1]/82 hover:text-[#D99B61] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#FAF8F1]/60">
              Contact &amp; Location
            </h3>
            <div className="space-y-3 text-sm text-[#FAF8F1]/85">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D99B61] shrink-0 mt-1" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  {BUSINESS_INFO.streetAddress}
                  <br />
                  London {BUSINESS_INFO.postcode}, {BUSINESS_INFO.country}
                </address>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D99B61] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="tabular-nums hover:text-[#D99B61] transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D99B61] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="hover:text-[#D99B61] transition-colors break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
              <p className="text-xs text-[#FAF8F1]/60 pt-1">
                Primary Contact: {BUSINESS_INFO.contactPerson}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF8F1]/60">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}. Kingsbury, London NW9.
          </p>
          <p>
            Proposed brand copy &amp; tutor profile fields marked as editable are awaiting owner confirmation.
          </p>
        </div>
      </div>
    </footer>
  );
}
