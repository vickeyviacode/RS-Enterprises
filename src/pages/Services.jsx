import PageHeader from '../components/PageHeader';
import ServiceCard from '../components/ServiceCard';
import services from '../data/services';

const serviceTitles = new Set([
  'AC General Service',
  'AC Deep Cleaning',
  'AC Repair',
  'AC Installation',
  'AC Uninstallation',
  'AC Gas Refilling',
  'AC Water Leakage Repair',
  'AC Cooling Problem Repair',
  'Split AC Service',
  'Window AC Service',
  'Commercial AC Service',
  'AC Annual Maintenance',
]);

export default function Services() {
  const visibleServices = services.filter((service) => serviceTitles.has(service.title));

  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Complete AC Service Solutions"
        description="Professional repair, installation, cleaning, gas refilling, and maintenance support for residential and commercial air conditioning systems."
      />
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
