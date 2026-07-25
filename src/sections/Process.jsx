import React, { useEffect, useRef } from 'react';
import { HiOutlineClipboardDocumentList, HiOutlineUser, HiOutlineTruck, HiOutlineCheckBadge } from 'react-icons/hi2';

const steps = [
  { icon: HiOutlineClipboardDocumentList, title: 'Select Your AC Service', desc: 'Choose the service you need from our comprehensive list of AC solutions.' },
  { icon: HiOutlineUser, title: 'Submit Your Details', desc: 'Fill in your contact information, address, and preferred service time.' },
  { icon: HiOutlineTruck, title: 'Technician Visits Your Location', desc: 'Our expert technician arrives at your doorstep at the scheduled time.' },
  { icon: HiOutlineCheckBadge, title: 'Service Completed', desc: 'We complete the service efficiently and ensure your AC works perfectly.' },
];

export default function Process() {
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
    <section ref={sectionRef} className="section-padding bg-gradient-to-br from-primary-50 to-accent-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <h2 className="section-heading">How It Works</h2>
          <p className="section-subheading">
            Getting your AC serviced is easy with our simple process
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="reveal relative text-center" style={{ transitionDelay: `${index * 150}ms` }}>
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 border-t-2 border-dashed border-accent-300" />
                )}
                
                <div className="relative z-10">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-white shadow-lg border border-accent-100 flex items-center justify-center group hover:bg-accent-500 transition-all duration-300">
                    <Icon className="w-10 h-10 text-accent-600 group-hover:text-white transition-colors" />
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-cta-500 text-white text-xs font-bold flex items-center justify-center shadow-md">
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-primary-500 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

