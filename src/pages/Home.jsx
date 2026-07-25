import { Link } from 'react-router-dom';
import Hero from '../sections/Hero';
import Stats from '../sections/Stats';
import ServicesPreview from '../sections/ServicesPreview';
import WhyChooseUs from '../sections/WhyChooseUs';
import Process from '../sections/Process';
import Problems from '../sections/Problems';
import AboutPreview from '../sections/AboutPreview';
import GalleryPreview from '../sections/GalleryPreview';
import Testimonials from '../sections/Testimonials';
import ServiceAreas from '../sections/ServiceAreas';
import BookingForm from '../sections/BookingForm';
import FAQ from '../sections/FAQ';
import ContactPreview from '../sections/ContactPreview';
import { HiCalendarDays } from 'react-icons/hi2';

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <ServicesPreview />
      <WhyChooseUs />
      <Process />
      <Problems />
      <AboutPreview />
      <GalleryPreview />
      <Testimonials />
      <ServiceAreas />
      <section className="bg-accent-50 py-12">
        <div className="container-custom flex flex-col items-center justify-between gap-5 rounded-2xl bg-white p-6 shadow-lg md:flex-row md:p-8">
          <div>
            <p className="font-bold uppercase tracking-wider text-accent-600">Need AC help today?</p>
            <h2 className="mt-2 text-2xl font-extrabold text-primary-500 md:text-3xl">Book a qualified RS Enterprises technician</h2>
          </div>
          <Link to="/booking" className="btn-primary whitespace-nowrap">
            <HiCalendarDays className="h-5 w-5" />
            Book AC Service
          </Link>
        </div>
      </section>
      <FAQ />
      <ContactPreview />
    </>
  );
}
