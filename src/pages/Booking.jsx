import PageHeader from '../components/PageHeader';
import BookingForm from '../sections/BookingForm';

export default function Booking() {
  return (
    <>
      <PageHeader
        eyebrow="Book Service"
        title="Schedule an AC Technician"
        description="Fill in your service details and send the booking request directly to RS Enterprises on WhatsApp."
      />
      <BookingForm />
    </>
  );
}
