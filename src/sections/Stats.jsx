import React, { useState, useEffect, useRef } from 'react';
import { BsPeople, BsTools, BsPersonCheck, BsCalendarCheck } from 'react-icons/bs';

const statsData = [
  { icon: BsPeople, label: 'Happy Customers', value: 5000, suffix: '+' },
  { icon: BsTools, label: 'AC Units Serviced', value: 12000, suffix: '+' },
  { icon: BsPersonCheck, label: 'Experienced Technicians', value: 25, suffix: '+' },
  { icon: BsCalendarCheck, label: 'Years of Experience', value: 10, suffix: '+' },
];

function CountUp({ end, suffix, isVisible }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, isVisible]);

  return (
    <span className="count-up text-3xl md:text-4xl font-extrabold text-white">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function Stats() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-16 bg-gradient-to-r from-primary-600 to-primary-500 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-accent-500/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-accent-400/10 rounded-full translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {statsData.map((stat) => (
            <div key={stat.label} className="text-center p-4">
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <stat.icon className="w-7 h-7 text-accent-300" />
              </div>
              <CountUp end={stat.value} suffix={stat.suffix} isVisible={isVisible} />
              <p className="text-gray-200 text-sm mt-1 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

