import React from 'react';
import { Link } from 'react-router-dom';
import { HiPhone, HiCalendarDays } from 'react-icons/hi2';
import { FiPhoneCall } from 'react-icons/fi';
import { BsShieldCheck, BsLightning, BsPeople } from 'react-icons/bs';
import companyDetails from '../data/companyDetails';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-primary">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiIGlkPSJnIj48c3RvcCBzdG9wLWNvbG9yPSIjZmZmIiBzdG9wLW9wYWNpdHk9IjAuMDQiIG9mZnNldD0iMCUiLz48c3RvcCBzdG9wLWNvbG9yPSIjZmZmIiBzdG9wLW9wYWNpdHk9IjAuMDIiIG9mZnNldD0iMTAwJSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGQ9Ik0wIDBoNjAwdjYwMEgweiIgZmlsbD0idXJsKCNnKSIvPjwvc3ZnPg==')] opacity-30" />
        {/* Decorative circles */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-400/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center pt-24 md:pt-28 lg:pt-0">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="hero-text-animate mb-4">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent-500/20 text-accent-200 rounded-full text-sm font-medium border border-accent-500/30">
                <BsLightning className="w-4 h-4" />
                Trusted AC Service in Chennai
              </span>
            </div>

            <h1 className="hero-text-animate text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
              Fast & Reliable AC Service at Your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-300 to-accent-400">
                Doorstep
              </span>
            </h1>

            <p className="hero-text-animate text-lg md:text-xl text-gray-300 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              RS Enterprises provides dependable AC repair, installation, cleaning, gas refilling, and maintenance services for homes, offices, and commercial spaces.
            </p>

            <div className="hero-text-animate flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-8">
              <Link
                to="/booking"
                className="w-full sm:w-auto px-8 py-4 bg-cta-500 hover:bg-cta-600 text-white font-bold rounded-xl transition-all duration-300 shadow-2xl hover:shadow-cta-500/30 hover:-translate-y-1 text-lg flex items-center justify-center gap-2"
              >
                <HiCalendarDays className="w-5 h-5" />
                Book AC Service
              </Link>
              <a
                href={`tel:${companyDetails.phone}`}
                className="w-full sm:w-auto px-8 py-4 border-2 border-white/30 hover:border-white text-white font-semibold rounded-xl transition-all duration-300 hover:bg-white/10 text-lg flex items-center justify-center gap-2"
              >
                <FiPhoneCall className="w-5 h-5" />
                Call Now
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="hero-text-animate grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
              <div className="text-center p-3 rounded-xl bg-white/10 backdrop-blur-sm">
                <BsShieldCheck className="w-5 h-5 text-accent-300 mx-auto mb-1" />
                <p className="text-white text-xs font-medium">Same Day</p>
                <p className="text-accent-200 text-[10px]">Service</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-white/10 backdrop-blur-sm">
                <BsPeople className="w-5 h-5 text-accent-300 mx-auto mb-1" />
                <p className="text-white text-xs font-medium">10+ Years</p>
                <p className="text-accent-200 text-[10px]">Experience</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-white/10 backdrop-blur-sm">
                <HiPhone className="w-5 h-5 text-accent-300 mx-auto mb-1" />
                <p className="text-white text-xs font-medium">Expert</p>
                <p className="text-accent-200 text-[10px]">Technicians</p>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Technician Image Card */}
          <div className="flex justify-center items-center mt-10 lg:mt-0">
            <div className="relative">
              {/* Decorative circles */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent-500/20 rounded-full blur-xl" />
              <div className="absolute -bottom-5 -left-5 w-24 h-24 bg-primary-400/20 rounded-full blur-xl" />

              {/* Hero Technician Image */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src="/service-images/ac-technician.jpg"
                  alt="RS Enterprises AC Technician"
                  className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  loading="eager"
                />

                {/* Optional dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              {/* Floating Card */}
              <div className="absolute -bottom-5 -left-4 sm:-bottom-6 sm:-left-6 bg-white rounded-xl shadow-2xl p-3 sm:p-4 w-48 sm:w-56 animate-float">
                <div className="flex items-center gap-3 mb-1 sm:mb-2">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-accent-100 flex items-center justify-center shrink-0">
                    <BsShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-accent-600" />
                  </div>
                  <div>
                    <p className="font-bold text-primary-500 text-xs sm:text-sm">Available Today</p>
                    <p className="text-gray-500 text-[10px] sm:text-xs">Technician ready</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500 text-xs sm:text-sm">★★★★★</span>
                  <span className="text-gray-500 text-[10px] sm:text-xs">(500+)</span>
                </div>
                <p className="text-gray-600 text-[10px] sm:text-xs mt-1">4.9 rating by customers</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/10 to-transparent" />
    </section>
  );
}

