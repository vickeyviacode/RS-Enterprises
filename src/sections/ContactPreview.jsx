import { useState } from 'react';
import { FiMapPin, FiPhoneCall, FiMail, FiClock, FiSend } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import companyDetails from '../data/companyDetails';
import serviceAreas from '../data/serviceAreas';

const digitsOnly = (value) => value.replace(/\D/g, '');

export default function ContactPreview() {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previousData) => ({ ...previousData, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
    setFormData({ name: '', phone: '', message: '' });
  };

  const whatsappUrl = `https://wa.me/${digitsOnly(companyDetails.whatsapp)}?text=${encodeURIComponent(
    'Hello RS Enterprises, I need help with AC service.'
  )}`;

  return (
    <section id="contact" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 font-bold uppercase tracking-wider text-accent-600">Contact Us</p>
          <h2 className="section-heading">Get in Touch with RS Enterprises</h2>
          <p className="text-gray-600">
            Contact our team for AC repair, installation, cleaning and maintenance services.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-5">
            <InfoCard icon={FiPhoneCall} title="Phone Number">
              <a href={`tel:${companyDetails.phone}`} className="font-semibold text-accent-700 hover:underline">
                {companyDetails.phone}
              </a>
            </InfoCard>
            <InfoCard icon={FaWhatsapp} title="WhatsApp">
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="font-semibold text-green-600 hover:underline">
                {companyDetails.whatsapp}
              </a>
            </InfoCard>
            <InfoCard icon={FiMail} title="Email Address">
              <a href={`mailto:${companyDetails.email}`} className="font-semibold text-accent-700 hover:underline">
                {companyDetails.email}
              </a>
            </InfoCard>
            <InfoCard icon={FiMapPin} title="Office Address">
              <p className="text-gray-600">{companyDetails.address.full}</p>
            </InfoCard>
            <InfoCard icon={FiClock} title="Working Hours">
              <p className="text-gray-600">{companyDetails.workingHours.weekday}</p>
              <p className="text-gray-600">{companyDetails.workingHours.sunday}</p>
            </InfoCard>
            <div className="rounded-2xl bg-white p-6 shadow-md">
              <h3 className="mb-2 text-xl font-bold text-gray-900">Service Locations</h3>
              <p className="text-gray-600">{serviceAreas.slice(0, 8).map((area) => area.name).join(', ')}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={`tel:${companyDetails.phone}`} className="btn-accent justify-center">Click to Call</a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-primary justify-center">
                <FaWhatsapp className="h-5 w-5" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow-lg md:p-8">
              {sent && (
                <div className="mb-5 rounded-lg bg-green-50 p-3 text-sm font-semibold text-green-700">
                  Message submitted successfully. Our team will contact you shortly.
                </div>
              )}
              <Input label="Name" id="contact-name" name="name" value={formData.name} onChange={handleChange} />
              <Input label="Mobile Number" id="contact-phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} />
              <div className="mb-5">
                <label htmlFor="contact-message" className="mb-2 block font-semibold text-gray-700">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Enter your message"
                  className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-accent-600"
                />
              </div>
              <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent-700 py-3 font-bold text-white transition hover:bg-accent-800">
                <FiSend className="h-5 w-5" />
                Send Message
              </button>
            </form>
            <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-lg">
              <iframe
                title="RS Enterprises Location Map"
                src="https://maps.google.com/maps?q=3%2F59%2C%20Mudichur%20Main%20Road%2C%20Mannivakkam%2C%20Chennai%20-%20600048&t=&z=16&ie=UTF8&iwloc=B&output=embed"
                width="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[300px] w-full md:h-[350px] lg:h-[400px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon: Icon, title, children }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-md">
      <div className="mb-2 flex items-center gap-3">
        <Icon className="h-5 w-5 text-accent-600" />
        <h3 className="text-xl font-bold text-gray-900">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function Input({ label, id, ...props }) {
  return (
    <div className="mb-5">
      <label htmlFor={id} className="mb-2 block font-semibold text-gray-700">{label}</label>
      <input
        id={id}
        required
        placeholder={`Enter your ${label.toLowerCase()}`}
        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-accent-600"
        {...props}
      />
    </div>
  );
}
