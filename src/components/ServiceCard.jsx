import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi2';

export default function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <article className="card service-card group flex h-full flex-col p-6">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-accent-50 transition-colors group-hover:bg-accent-100">
        <Icon className="h-7 w-7 text-accent-600" />
      </div>
      <h2 className="mb-3 text-xl font-bold text-primary-500 transition-colors group-hover:text-accent-700">
        {service.title}
      </h2>
      <p className="mb-5 flex-1 text-sm leading-relaxed text-gray-600">
        {service.description || service.shortDesc}
      </p>
      <Link to="/booking" className="btn-primary justify-center">
        Book Service
        <HiArrowRight className="h-4 w-4" />
      </Link>
    </article>
  );
}
