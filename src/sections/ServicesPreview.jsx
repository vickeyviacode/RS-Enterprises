import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi2';
import services from '../data/services';

export default function ServicesPreview() {
  const sectionRef = useRef(null);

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
        <div className="text-center mb-12 reveal">
          <h2 className="section-heading">Our AC Services</h2>
          <p className="section-subheading">
            Comprehensive air conditioning solutions for your home and business needs
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="reveal card p-6 service-card group cursor-pointer"
                style={{ transitionDelay: `${(index % 4) * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-xl bg-accent-50 flex items-center justify-center mb-4 group-hover:bg-accent-100 transition-colors">
                  <Icon className="w-7 h-7 text-accent-600" />
                </div>
                <h3 className="text-lg font-bold text-primary-500 mb-2 group-hover:text-accent-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {service.shortDesc}
                </p>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-accent-600 font-medium text-sm hover:gap-3 transition-all"
                >
                  Learn More
                  <HiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

