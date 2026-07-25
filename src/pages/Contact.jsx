import PageHeader from '../components/PageHeader';
import ContactPreview from '../sections/ContactPreview';
import ServiceAreas from '../sections/ServiceAreas';

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to RS Enterprises"
        description="Call, WhatsApp, or send a message to book AC repair, installation, cleaning, and maintenance support."
      />
      <ContactPreview />
      <ServiceAreas />
    </>
  );
}
