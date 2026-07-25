import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiOutlineUserGroup, HiOutlineStar, HiOutlineShieldCheck, HiOutlineClock } from 'react-icons/hi2';
import { BsAward } from 'react-icons/bs';

export default function AboutPreview() {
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

  const highlights = [
    { icon: HiOutlineUserGroup, text: 'Experienced & Certified Technicians' },
    { icon: HiOutlineStar, text: 'Customer-Focused Service Approach' },
    { icon: HiOutlineShieldCheck, text: 'Quality Workmanship Guaranteed' },
    { icon: HiOutlineClock, text: 'Timely Support & Quick Response' },
  ];

  return (
    <section id="about" ref={sectionRef} className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="reveal relative">
            <div className="relative rounded-2xl overflow-hidden">
              <div className="aspect-[4/3] bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center">
                <div className="text-center p-8">
                  <HiOutlineUserGroup className="w-20 h-20 text-accent-300 mx-auto mb-4" />
                  <p className="text-white text-xl font-medium">About RS Enterprises</p>
                  <p className="text-accent-200 text-sm">Company Image Placeholder</p>
                </div>
              </div>
              {/* Experience Badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-cta-50 flex items-center justify-center">
                  <BsAward className="w-6 h-6 text-cta-500" />
                </div>
                <div>
                  <p className="font-bold text-primary-500 text-lg">10+ Years</p>
                  <p className="text-gray-500 text-xs">of Excellence</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="reveal">
            <h2 className="section-heading mb-6">About RS Enterprises</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              RS Enterprises is a trusted AC service provider based in Chennai, dedicated to delivering 
              reliable and professional air conditioning solutions for residential and commercial customers. 
              With over 10 years of industry experience, we have built a strong reputation for quality service, 
              customer satisfaction, and technical expertise.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Our team of skilled technicians is trained to handle all types of AC systems, including split ACs, 
              window ACs, cassette ACs, and commercial cooling systems. We use genuine spare parts, follow 
              safe service practices, and ensure every job is completed to the highest standards.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              At RS Enterprises, we believe in building long-term relationships with our customers through 
              transparent service, fair pricing, and reliable support. Whether you need a quick repair, 
              regular maintenance, or a complete installation, our team is ready to help.
            </p>

            {/* Highlights */}
            <div className="grid sm:grid-cols-2 gap-3 mb-6">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                    <Icon className="w-4 h-4 text-accent-600 shrink-0" />
                    <span>{item.text}</span>
                  </div>
                );
              })}
            </div>

            <Link to="/booking" className="btn-primary">
              Book a Technician
              <HiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

