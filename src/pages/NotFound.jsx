import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center bg-gray-50 py-20">
      <div className="container-custom text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent-600">404</p>
        <h1 className="mt-3 text-4xl font-extrabold text-primary-500 md:text-5xl">Page Not Found</h1>
        <p className="mx-auto mt-4 max-w-xl text-gray-600">
          The page you are looking for is unavailable. Return home or book an AC service with RS Enterprises.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/" className="btn-accent justify-center">Go Home</Link>
          <Link to="/booking" className="btn-primary justify-center">Book Service</Link>
        </div>
      </div>
    </section>
  );
}
