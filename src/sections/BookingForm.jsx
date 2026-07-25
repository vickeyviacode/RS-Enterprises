import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import companyDetails from '../data/companyDetails';

const initialForm = {
  name: '',
  phone: '',
  email: '',
  address: '',
  area: '',
  acType: '',
  units: '1',
  service: '',
  preferredDate: '',
  preferredTime: '',
  description: '',
};

const acTypes = ['Split AC', 'Window AC', 'Cassette AC', 'Central AC', 'Commercial AC', 'Other'];
const serviceOptions = [
  'AC General Service',
  'AC Deep Cleaning',
  'AC Repair',
  'AC Installation',
  'AC Uninstallation',
  'AC Gas Refilling',
  'Water Leakage Repair',
  'Cooling Problem Repair',
  'Commercial AC Service',
];

const digitsOnly = (value) => value.replace(/\D/g, '');

export default function BookingForm() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [successRef, setSuccessRef] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previousData) => ({ ...previousData, [name]: value }));
    setErrors((previousErrors) => ({ ...previousErrors, [name]: '' }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Customer name is required.';
    if (!/^\d{10}$/.test(digitsOnly(formData.phone))) nextErrors.phone = 'Enter a valid 10 digit mobile number.';
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) nextErrors.email = 'Enter a valid email address.';
    if (!formData.address.trim()) nextErrors.address = 'Address is required.';
    if (!formData.area.trim()) nextErrors.area = 'Area is required.';
    if (!formData.acType) nextErrors.acType = 'Select an AC type.';
    if (!formData.units || Number(formData.units) < 1) nextErrors.units = 'Enter at least one unit.';
    if (!formData.service) nextErrors.service = 'Select a required service.';
    if (!formData.preferredDate) nextErrors.preferredDate = 'Select a preferred date.';
    if (!formData.preferredTime) nextErrors.preferredTime = 'Select a preferred time.';
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const reference = `RSE-${Date.now().toString().slice(-6)}`;
    const booking = { ...formData, reference, createdAt: new Date().toISOString() };
    const bookings = JSON.parse(localStorage.getItem('rs_enterprises_bookings') || '[]');
    localStorage.setItem('rs_enterprises_bookings', JSON.stringify([booking, ...bookings]));

    const message = [
      `Booking Reference: ${reference}`,
      `Name: ${formData.name}`,
      `Mobile: ${formData.phone}`,
      `Email: ${formData.email || 'Not provided'}`,
      `Address: ${formData.address}`,
      `Area: ${formData.area}`,
      `AC Type: ${formData.acType}`,
      `Units: ${formData.units}`,
      `Service: ${formData.service}`,
      `Preferred Date: ${formData.preferredDate}`,
      `Preferred Time: ${formData.preferredTime}`,
      `Problem: ${formData.description || 'Not provided'}`,
    ].join('\n');

    setSuccessRef(reference);
    window.open(`https://wa.me/${digitsOnly(companyDetails.whatsapp)}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setFormData(initialForm);
  };

  const inputClass = 'w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-accent-600 focus:ring-2 focus:ring-accent-100';
  const labelClass = 'mb-2 block font-semibold text-gray-700';

  return (
    <section id="booking" className="section-padding bg-primary-900">
      <div className="container-custom">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="text-white">
            <p className="mb-3 font-bold uppercase tracking-wider text-accent-300">Book a Technician</p>
            <h2 className="mb-5 text-3xl font-extrabold md:text-4xl">Schedule Your AC Service</h2>
            <p className="mb-6 leading-7 text-gray-300">
              Share your AC service requirement and our team will confirm the appointment details shortly.
            </p>
            <div className="space-y-4 text-gray-200">
              <p>✓ Experienced AC technicians</p>
              <p>✓ Residential and commercial service</p>
              <p>✓ Quick customer support</p>
              <p>✓ Reliable workmanship</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow-xl md:p-8" noValidate>
            {successRef && (
              <div className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-700">
                Booking submitted successfully. Reference number: {successRef}
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Customer Name" name="name" value={formData.name} onChange={handleChange} error={errors.name} className={inputClass} labelClass={labelClass} placeholder="Enter your name" />
              <Field label="Mobile Number" name="phone" type="tel" value={formData.phone} onChange={handleChange} error={errors.phone} className={inputClass} labelClass={labelClass} placeholder="10 digit mobile number" />
              <Field label="Email" name="email" type="email" value={formData.email} onChange={handleChange} error={errors.email} className={inputClass} labelClass={labelClass} placeholder="name@example.com" />
              <Field label="Area" name="area" value={formData.area} onChange={handleChange} error={errors.area} className={inputClass} labelClass={labelClass} placeholder="Your service area" />
              <Select label="AC Type" name="acType" value={formData.acType} onChange={handleChange} error={errors.acType} options={acTypes} className={inputClass} labelClass={labelClass} />
              <Field label="Number of Units" name="units" type="number" min="1" value={formData.units} onChange={handleChange} error={errors.units} className={inputClass} labelClass={labelClass} />
              <Select label="Required Service" name="service" value={formData.service} onChange={handleChange} error={errors.service} options={serviceOptions} className={inputClass} labelClass={labelClass} />
              <Field label="Preferred Date" name="preferredDate" type="date" value={formData.preferredDate} onChange={handleChange} error={errors.preferredDate} className={inputClass} labelClass={labelClass} />
              <Field label="Preferred Time" name="preferredTime" type="time" value={formData.preferredTime} onChange={handleChange} error={errors.preferredTime} className={inputClass} labelClass={labelClass} />
            </div>

            <div className="mt-5">
              <label htmlFor="address" className={labelClass}>Address</label>
              <textarea id="address" name="address" rows="3" value={formData.address} onChange={handleChange} placeholder="Full service address" className={`${inputClass} resize-none`} />
              {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
            </div>

            <div className="mt-5">
              <label htmlFor="description" className={labelClass}>Problem Description</label>
              <textarea id="description" name="description" rows="4" value={formData.description} onChange={handleChange} placeholder="Describe your AC problem" className={`${inputClass} resize-none`} />
            </div>

            <button type="submit" className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-cta-500 py-3 font-bold text-white transition hover:bg-cta-600">
              <FaWhatsapp className="h-5 w-5" />
              Book AC Service on WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, labelClass, className, error, ...props }) {
  return (
    <div>
      <label htmlFor={props.name} className={labelClass}>{label}</label>
      <input id={props.name} {...props} className={className} />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}

function Select({ label, labelClass, className, error, options, ...props }) {
  return (
    <div>
      <label htmlFor={props.name} className={labelClass}>{label}</label>
      <select id={props.name} {...props} className={className}>
        <option value="">Select an option</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
