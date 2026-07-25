import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { HiOutlineShieldCheck, HiOutlineUserGroup, HiOutlineWrenchScrewdriver } from 'react-icons/hi2';

const values = [
  ['Mission', 'To provide dependable AC services with clear communication, skilled workmanship, and timely support for every customer.'],
  ['Vision', 'To become a trusted local service partner for homes, offices, showrooms, and commercial spaces that need reliable cooling support.'],
  ['Commitment', 'We focus on careful diagnosis, professional service practices, and customer satisfaction from booking to completion.'],
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About RS Enterprises"
        title="Trusted AC Service for Homes and Businesses"
        description="RS Enterprises delivers professional AC repair, cleaning, installation, gas refilling, and maintenance with experienced technicians and reliable customer support."
      />
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="section-heading">Professional Cooling Support</h2>
              <p className="mb-5 leading-8 text-gray-700">
                RS Enterprises helps residential and commercial customers keep their AC systems efficient, safe, and dependable. Our technicians handle split AC, window AC, cassette AC, central AC, and commercial cooling units with a practical, service-first approach.
              </p>
              <p className="leading-8 text-gray-700">
                From routine maintenance to urgent repair work, we focus on honest guidance, clean execution, and quality workmanship. Every service visit is handled with care for your space, your time, and your equipment.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Feature icon={HiOutlineUserGroup} title="Experienced Technicians" />
              <Feature icon={HiOutlineShieldCheck} title="Quality Workmanship" />
              <Feature icon={HiOutlineWrenchScrewdriver} title="Residential Support" />
              <Feature icon={HiOutlineWrenchScrewdriver} title="Commercial Support" />
            </div>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map(([title, text]) => (
              <article key={title} className="card p-6">
                <h3 className="mb-3 text-xl font-bold text-primary-500">{title}</h3>
                <p className="leading-7 text-gray-600">{text}</p>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-primary-900 p-8 text-center text-white">
            <h2 className="text-3xl font-extrabold">Why Choose RS Enterprises?</h2>
            <p className="mx-auto mt-4 max-w-3xl leading-7 text-gray-300">
              Customers choose us for quick response, trained technicians, transparent service, and consistent support for both home and business air conditioning needs.
            </p>
            <Link to="/booking" className="btn-primary mt-7">Book Technician</Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Feature({ icon: Icon, title }) {
  return (
    <div className="rounded-xl bg-accent-50 p-5">
      <Icon className="mb-3 h-8 w-8 text-accent-600" />
      <h3 className="font-bold text-primary-500">{title}</h3>
    </div>
  );
}
