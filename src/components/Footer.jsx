import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiYoutube, FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import companyDetails from '../data/companyDetails';

const quickLinks = [
  ['Home', '/'],
  ['Services', '/services'],
  ['About', '/about'],
  ['Gallery', '/gallery'],
  ['Booking', '/booking'],
  ['Contact', '/contact'],
];

const serviceLinks = [
  'AC Repair',
  'AC Cleaning',
  'AC Installation',
  'Gas Refilling',
  'Water Leakage Repair',
  'Commercial AC Service',
];

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white">
      <div className="container-custom py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="mb-4 text-2xl font-extrabold">RS Enterprises</h2>
            <p className="leading-7 text-gray-300">{companyDetails.description}</p>
            <div className="mt-5 flex gap-3">
              <a href={companyDetails.socialMedia.facebook} className="rounded-full bg-white/10 p-2 hover:bg-accent-500" aria-label="Facebook">
                <FiFacebook className="h-5 w-5" />
              </a>
              <a href={companyDetails.socialMedia.instagram} className="rounded-full bg-white/10 p-2 hover:bg-accent-500" aria-label="Instagram">
                <FiInstagram className="h-5 w-5" />
              </a>
              <a href={companyDetails.socialMedia.youtube} className="rounded-full bg-white/10 p-2 hover:bg-accent-500" aria-label="YouTube">
                <FiYoutube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-bold">Quick Links</h3>
            <div className="flex flex-col gap-3 text-gray-300">
              {quickLinks.map(([label, to]) => (
                <Link key={to} to={to} className="hover:text-white">
                  {label}
                </Link>
              ))}
              <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-white">Terms</Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-bold">Our Services</h3>
            <div className="flex flex-col gap-3 text-gray-300">
              {serviceLinks.map((service) => (
                <Link key={service} to="/services" className="hover:text-white">
                  {service}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-bold">Contact Details</h3>
            <div className="space-y-3 text-gray-300">
              <p className="flex gap-2"><FiPhone className="mt-1 shrink-0" /> {companyDetails.phone}</p>
              <p className="flex gap-2"><FiMail className="mt-1 shrink-0" /> {companyDetails.email}</p>
              <p className="flex gap-2"><FiMapPin className="mt-1 shrink-0" /> {companyDetails.address.full}</p>
              <p>{companyDetails.workingHours.weekday}</p>
              <p>{companyDetails.workingHours.sunday}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-sm text-gray-400">
        © 2026 RS Enterprises. All rights reserved.
      </div>
    </footer>
  );
}
