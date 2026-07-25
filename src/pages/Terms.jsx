import PageHeader from '../components/PageHeader';

export default function Terms() {
  return (
    <>
      <PageHeader
        eyebrow="Terms"
        title="Terms and Conditions"
        description="Please review these general service terms before booking an AC technician."
      />
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl space-y-6 leading-8 text-gray-700">
          <p>Bookings submitted through this website are service requests. Appointment confirmation depends on technician availability and customer confirmation.</p>
          <p>RS Enterprises technicians inspect the AC unit before recommending repair, cleaning, installation, or maintenance work. Final service scope may vary based on equipment condition and site requirements.</p>
          <p>Customers should provide safe access to the service location, accurate contact details, and relevant AC problem information.</p>
          <p>No pricing is displayed on this website. Service estimates, if required, will be communicated directly by RS Enterprises before work begins.</p>
        </div>
      </section>
    </>
  );
}
