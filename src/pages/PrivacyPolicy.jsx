import PageHeader from '../components/PageHeader';

export default function PrivacyPolicy() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy Policy"
        title="How RS Enterprises Handles Customer Information"
        description="This page explains how booking and contact information is used for service communication."
      />
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl space-y-6 leading-8 text-gray-700">
          <p>RS Enterprises collects customer details such as name, phone number, email, address, service requirement, and preferred appointment time only to respond to enquiries and manage AC service bookings.</p>
          <p>Booking details saved in this website are stored locally in your browser and may also be sent through WhatsApp when you submit a booking request.</p>
          <p>We do not sell customer information. Contact details are used to confirm appointments, provide service updates, and respond to customer requests.</p>
          <p>To update or remove information shared with RS Enterprises, contact us using the phone number or email listed on the Contact page.</p>
        </div>
      </section>
    </>
  );
}
