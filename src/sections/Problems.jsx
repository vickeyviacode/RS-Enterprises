import React, { useState, useEffect, useRef } from 'react';
import {
  HiOutlineSun,
  HiOutlineExclamationTriangle,
  HiOutlineSpeakerXMark,
  HiOutlineXMark,
  HiOutlinePower,
  HiOutlineBolt,
  HiOutlineCloud,
  HiOutlineSignal,
  HiOutlineDevicePhoneMobile,
  HiOutlineCog6Tooth,
} from 'react-icons/hi2';
import { FiChevronDown } from 'react-icons/fi';

const problems = [
  { icon: HiOutlineSun, title: 'AC Not Cooling', desc: 'Your AC runs but does not cool the room effectively. This could be due to low refrigerant, dirty filters, or compressor issues.' },
  { icon: HiOutlineExclamationTriangle, title: 'Water Leakage', desc: 'Water dripping from your indoor unit can damage walls and floors. Common causes include clogged drains or refrigerant issues.' },
  { icon: HiOutlineSpeakerXMark, title: 'Unusual Noise', desc: 'Strange sounds like rattling, buzzing, or squealing indicate loose parts, fan problems, or compressor issues needing attention.' },
  { icon: HiOutlineXMark, title: 'Bad Smell', desc: 'Musty or unpleasant odors from your AC suggest bacterial growth, mold, or accumulated dirt inside the unit.' },
  { icon: HiOutlinePower, title: 'AC Not Turning On', desc: 'If your AC does not power on, it could be an electrical issue, remote control problem, or internal component failure.' },
  { icon: HiOutlineBolt, title: 'High Electricity Consumption', desc: 'An inefficient AC consumes more power. Regular maintenance and cleaning can restore efficiency and reduce bills.' },
  { icon: HiOutlineCloud, title: 'Ice Formation', desc: 'Ice building up on your AC pipes or unit indicates refrigerant issues, airflow problems, or dirty coils.' },
  { icon: HiOutlineSignal, title: 'Weak Airflow', desc: 'Poor airflow from your AC vents is often caused by dirty filters, blocked ducts, or fan motor issues.' },
  { icon: HiOutlineDevicePhoneMobile, title: 'Remote Control Issues', desc: 'If your AC remote is not working, it could be a battery issue, sensor problem, or circuit board failure.' },
  { icon: HiOutlineCog6Tooth, title: 'Compressor Problems', desc: 'The compressor is the heart of your AC. Issues here require immediate professional attention to prevent complete breakdown.' },
];

export default function Problems() {
  const [openIndex, setOpenIndex] = useState(null);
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

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={sectionRef} className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <h2 className="section-heading">AC Problems We Fix</h2>
          <p className="section-subheading">
            Common air conditioner issues resolved by our expert technicians
          </p>
        </div>

        <div className="max-w-3xl mx-auto reveal">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="border-b border-gray-100 last:border-0"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className={`w-full flex items-center gap-4 py-4 px-4 text-left transition-all duration-300 hover:bg-gray-50 rounded-lg ${
                    isOpen ? 'bg-accent-50' : ''
                  }`}
                  aria-expanded={isOpen}
                  aria-controls={`problem-content-${index}`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    isOpen ? 'bg-accent-500 text-white' : 'bg-accent-50 text-accent-600'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`flex-1 font-medium transition-colors ${
                    isOpen ? 'text-accent-600' : 'text-gray-800'
                  }`}>
                    {problem.title}
                  </span>
                  <FiChevronDown
                    className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  id={`problem-content-${index}`}
                  className={`accordion-content ${isOpen ? 'open' : ''}`}
                >
                  <div className="px-4 pb-4 pt-0 text-gray-600 text-sm leading-relaxed pl-16">
                    {problem.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

