import { useState, useEffect, useRef } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import services from '../data/services';

export default function ServicesPreview() {
  const [openIndex, setOpenIndex] = useState(null);
  const sectionRef = useRef(null);

  const toggleService = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  // Preserve the existing scroll-reveal animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading — preserved exactly */}
        <div className="text-center mb-12 reveal">
          <h2 className="section-heading">Our AC Services</h2>
          <p className="section-subheading">
            Comprehensive air conditioning solutions for your home and business needs
          </p>
        </div>

        {/* Single-column accordion — one service per row, full width */}
        <div className="mx-auto max-w-3xl flex flex-col gap-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isOpen = openIndex === index;

            return (
              <article
                key={service.id}
                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 reveal`}
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                {/* Accordion border overlay — applied via wrapper class */}
                <div
                  className={`h-full rounded-2xl transition-all duration-300 ${isOpen
                    ? 'border border-accent-400 shadow-lg ring-1 ring-accent-400/20'
                    : 'border border-transparent hover:border-accent-200 hover:shadow-md'
                    }`}
                >
                  {/* ── Card header (fully clickable button, no nested buttons) ── */}
                  <button
                    type="button"
                    onClick={() => toggleService(index)}
                    aria-expanded={isOpen}
                    aria-controls={`home-service-details-${index}`}
                    id={`home-service-header-${index}`}
                    className="flex w-full cursor-pointer items-center gap-4 p-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
                  >
                    {/* Icon badge */}
                    <span
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${isOpen
                        ? 'bg-accent-500 text-white'
                        : 'bg-accent-50 text-accent-600'
                        }`}
                    >
                      <Icon className="h-7 w-7" />
                    </span>

                    {/* Service title */}
                    <h3
                      className={`flex-1 text-base font-bold leading-snug transition-colors duration-200 ${isOpen ? 'text-accent-700' : 'text-primary-500'
                        }`}
                    >
                      {service.title}
                    </h3>

                    {/* Chevron — rotates 180° when open */}
                    <FiChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-accent-500' : 'text-slate-400'
                        }`}
                    />
                  </button>

                  {/* ── Expandable content — CSS grid-rows trick for smooth slide ── */}
                  <div
                    id={`home-service-details-${index}`}
                    role="region"
                    aria-labelledby={`home-service-header-${index}`}
                    className={`grid transition-all duration-300 ease-in-out ${isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                      }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-gray-100 px-7 pb-7 pt-6">
                        <p className="text-base leading-8 text-gray-600">
                          {service.description || service.shortDesc}
                        </p>

                        <div className="mt-6 overflow-hidden rounded-2xl bg-gray-100 shadow-md">
                          <img
                            src={service.image}
                            alt={service.alt || service.title}
                            loading="lazy"
                            className="block aspect-[16/9] w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                            onError={(event) => {
                              event.currentTarget.parentElement.style.display = "none";
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
