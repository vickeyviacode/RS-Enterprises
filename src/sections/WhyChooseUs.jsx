import React, { useEffect, useRef } from 'react';
import {
  HiOutlineUserGroup,
  HiOutlineBolt,
  HiOutlineEye,
  HiOutlineCog6Tooth,
  HiOutlineShieldCheck,
  HiOutlineStar,
  HiOutlineBuildingOffice2,
  HiOutlinePhoneArrowDownLeft,
} from 'react-icons/hi2';
import { BsAward } from 'react-icons/bs';
import companyDetails from '../data/companyDetails';

const benefits = [
  { icon: HiOutlineUserGroup, title: 'Trained & Experienced Technicians', desc: 'Our technicians are certified and trained to handle all AC brands and models with expertise.' },
  { icon: HiOutlineBolt, title: 'Same-Day Service Availability', desc: 'Need urgent AC repair? We offer same-day service to restore your comfort quickly.' },
  { icon: HiOutlineEye, title: 'Transparent Service Process', desc: 'We explain the problem and solution before starting any work. No hidden charges or surprises.' },
  { icon: HiOutlineCog6Tooth, title: 'Genuine Spare Parts', desc: 'We use only genuine manufacturer-approved spare parts for all repairs and replacements.' },
  { icon: HiOutlineShieldCheck, title: 'Clean & Safe Workmanship', desc: 'Our team follows strict safety protocols and leaves your space clean after every service.' },
  { icon: HiOutlineStar, title: 'Service Quality Assurance', desc: 'We stand behind our work with a service guarantee for your peace of mind.' },
  { icon: HiOutlineBuildingOffice2, title: 'Residential & Commercial Support', desc: 'From homes to offices, we provide tailored AC solutions for every space.' },
  { icon: HiOutlinePhoneArrowDownLeft, title: 'Quick Customer Assistance', desc: 'Our support team is ready to assist you with prompt responses and helpful guidance.' },
];

export default function WhyChooseUs() {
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
    <section id="why-choose-us" ref={sectionRef} className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <h2 className="section-heading">Why Choose RS Enterprises?</h2>
          <p className="section-subheading">
            We deliver quality AC services that you can trust
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="reveal relative">
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary-100 to-accent-50 p-8">
              <div className="w-full aspect-[4/3] rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                <div className="text-center p-6">
                  <HiOutlineUserGroup className="w-16 h-16 text-accent-300 mx-auto mb-4" />
                  <p className="text-white text-lg font-medium">Trusted AC Service Provider</p>
                  <p className="text-accent-200 text-sm">Image Placeholder</p>
                </div>
              </div>
              {/* Experience Badge */}
              <div className="absolute -bottom-4 -right-4 bg-cta-500 text-white rounded-xl shadow-xl p-4 text-center">
                <BsAward className="w-8 h-8 mx-auto mb-1" />
                <p className="font-bold text-xl">10+</p>
                <p className="text-xs">Years Experience</p>
              </div>
            </div>
          </div>

          {/* Right - Benefits Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="reveal p-4 rounded-xl bg-gray-50 hover:bg-accent-50 border border-gray-100 hover:border-accent-200 transition-all duration-300 group"
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <div className="w-10 h-10 rounded-lg bg-white shadow-sm flex items-center justify-center mb-3 group-hover:bg-accent-500 transition-colors">
                    <Icon className="w-5 h-5 text-accent-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-primary-500 text-sm mb-1">{benefit.title}</h3>
                  <p className="text-gray-600 text-xs leading-relaxed">{benefit.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

