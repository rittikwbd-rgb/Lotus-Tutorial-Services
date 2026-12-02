import {ArrowRight, User} from 'lucide-react';
import {PageRoute, TUTOR_PROFILE} from '../data/siteContent';
import {NavigationOptions} from '../hooks/useRouter';

interface TutorProfileSectionProps {
  onNavigate?: (route: PageRoute, options?: NavigationOptions) => void;
  showAboutLink?: boolean;
}

export function TutorProfileSection({
  onNavigate,
  showAboutLink = true,
}: TutorProfileSectionProps) {
  return (
    <section className="py-20 lg:py-24 bg-[#FAF8F1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Portrait Placeholder Frame ready for actual tutor photograph */}
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] rounded-2xl border border-[#244D40]/15 bg-gradient-to-br from-[#DCE8DD]/65 via-[#FAF8F1] to-[#E8ECE6] p-8 flex flex-col justify-between relative overflow-hidden">
              <svg
                aria-hidden="true"
                className="absolute -right-12 -top-12 w-56 h-56 text-[#244D40]/6"
                viewBox="0 0 200 200"
                fill="none"
              >
                <circle cx="100" cy="100" r="85" stroke="currentColor" strokeWidth="1" />
                <circle cx="100" cy="100" r="55" stroke="currentColor" strokeWidth="1" />
              </svg>

              <div className="relative flex items-center justify-between text-xs text-[#244D40]/80">
                <span className="font-medium">Portrait Frame</span>
                <span>Awaiting Photograph</span>
              </div>

              <div className="relative my-auto flex flex-col items-center text-center py-8">
                <div className="w-24 h-24 rounded-full border border-[#244D40]/20 bg-[#FAF8F1] flex items-center justify-center mb-5 shadow-sm">
                  <User className="w-10 h-10 text-[#244D40]/70" aria-hidden="true" />
                </div>
                <p className="font-serif text-2xl font-semibold text-[#192D43]">
                  {TUTOR_PROFILE.name}
                </p>
                <p className="text-xs text-[#303735]/70 mt-1.5 max-w-xs">
                  Editorial portrait placeholder — ready to be replaced with an approved
                  photograph of Gaurang Morjaria.
                </p>
              </div>

              <div className="relative pt-4 border-t border-[#244D40]/12 flex items-center justify-between text-xs text-[#303735]/70">
                <span>Lotus Tutorial Services</span>
                <span>Kingsbury · NW9</span>
              </div>
            </div>
          </div>

          {/* Copy and Editable Credential Slots */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#244D40] mb-3">
                Tutor Introduction · Subject to Profile Approval
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#192D43]">
                Meet the Person Behind the Learning.
              </h2>
              <p className="mt-2 text-base font-medium text-[#244D40]">
                {TUTOR_PROFILE.name} — {TUTOR_PROFILE.role}
              </p>
            </div>

            <p className="text-base leading-relaxed text-[#303735]/88">
              {TUTOR_PROFILE.introCopy}
            </p>

            {/* Structured Editable Profile Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {TUTOR_PROFILE.editableFields.map((field) => (
                <div
                  key={field.label}
                  className="p-5 rounded-xl border border-[#244D40]/12 bg-white/70"
                >
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#244D40] mb-2">
                    {field.label}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#303735]/80">
                    {field.placeholder}
                  </p>
                </div>
              ))}
            </div>

            {showAboutLink && onNavigate && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#244D40] hover:text-[#192D43] transition-colors cursor-pointer group"
                >
                  <span>Read More About Our Philosophy</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
