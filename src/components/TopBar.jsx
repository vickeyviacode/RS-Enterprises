import React from 'react';
import { FiPhone, FiClock, FiAlertCircle } from 'react-icons/fi';
import { HiOutlineEnvelope } from 'react-icons/hi2';
import companyDetails from '../data/companyDetails';

export default function TopBar() {
  return (
    <div className="bg-primary-800 text-white text-sm hidden md:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-accent-300">
              <FiAlertCircle className="w-3.5 h-3.5" />
              <span className="font-medium">Emergency AC Service Available</span>
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={`tel:${companyDetails.phone}`}
              className="flex items-center gap-1.5 hover:text-accent-300 transition-colors"
              aria-label={`Call us at ${companyDetails.phone}`}
            >
              <FiPhone className="w-3.5 h-3.5" />
              <span>{companyDetails.phone}</span>
            </a>
            <a
              href={`mailto:${companyDetails.email}`}
              className="flex items-center gap-1.5 hover:text-accent-300 transition-colors"
              aria-label={`Email us at ${companyDetails.email}`}
            >
              <HiOutlineEnvelope className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">{companyDetails.email}</span>
            </a>
            <span className="flex items-center gap-1.5 text-gray-300">
              <FiClock className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">{companyDetails.workingHours.weekday}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

