import { FiPhoneCall, FiArrowUp } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import companyDetails from '../data/companyDetails';

const digitsOnly = (value) => value.replace(/\D/g, '');

export default function FloatingActions() {
  const whatsappUrl = `https://wa.me/${digitsOnly(companyDetails.whatsapp)}?text=${encodeURIComponent(
    'Hello RS Enterprises, I would like to book an AC service.'
  )}`;

  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <a
        href={`tel:${companyDetails.phone}`}
        aria-label="Call RS Enterprises"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-600 text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-accent-700 sm:h-14 sm:w-14"
      >
        <FiPhoneCall className="h-5 w-5" />
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with RS Enterprises on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-green-600 sm:h-14 sm:w-14"
      >
        <FaWhatsapp className="h-6 w-6" />
      </a>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-700 text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-primary-800 sm:h-14 sm:w-14"
      >
        <FiArrowUp className="h-5 w-5" />
      </button>
    </div>
  );
}
