import React, { useEffect, useRef } from 'react';
import { HiXMark, HiCheck, HiArrowRight } from 'react-icons/hi2';
import { FiTool } from 'react-icons/fi';

export default function ServiceModal({ service, onClose, onBookService }) {
  const modalRef = useRef(null);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEsc);
    document.addEventListener('mousedown', handleClickOutside);

    // Focus trap
    modalRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  const Icon = service.icon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Service details for ${service.title}`}
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-slide-up"
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-accent-50 flex items-center justify-center">
              <Icon className="w-6 h-6 text-accent-600" />
            </div>
            <h3 className="text-xl font-bold text-primary-500">{service.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
            aria-label="Close modal"
          >
            <HiXMark className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-6">
          <p className="text-gray-700 leading-relaxed mb-6">{service.description}</p>

          {/* Common Problems */}
          <div className="mb-6">
            <h4 className="font-bold text-primary-500 mb-3 flex items-center gap-2">
              <span className="w-1 h-5 bg-accent-500 rounded-full inline-block" />
              Common Problems We Fix
            </h4>
            <ul className="space-y-2">
              {service.commonProblems.map((problem, idx) => (
                <li key={idx} className="flex items-start gap-2 text-gray-700 text-sm">
                  <HiCheck className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Process */}
          <div className="mb-6">
            <h4 className="font-bold text-primary-500 mb-3 flex items-center gap-2">
              <span className="w-1 h-5 bg-accent-500 rounded-full inline-block" />
              Our Service Process
            </h4>
            <ol className="space-y-3">
              {service.process.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-700 text-sm">
                  <span className="w-6 h-6 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center text-xs font-bold shrink-0">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* CTA */}
          <button
            onClick={() => {
              onBookService();
            }}
            className="w-full px-6 py-3.5 bg-cta-500 hover:bg-cta-600 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            <FiTool className="w-4 h-4" />
            Book This Service
            <HiArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

