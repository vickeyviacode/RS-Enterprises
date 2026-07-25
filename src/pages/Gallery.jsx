import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { HiXMark } from 'react-icons/hi2';

const galleryItems = [
  { title: 'AC Cleaning', category: 'AC Cleaning', image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80' },
  { title: 'Split AC Installation', category: 'AC Installation', image: 'https://images.unsplash.com/photo-1581092919535-7146ff1a590b?auto=format&fit=crop&w=900&q=80' },
  { title: 'Technician Repair Visit', category: 'AC Repair', image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80' },
  { title: 'Outdoor Unit Service', category: 'Outdoor Unit Service', image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80' },
  { title: 'Indoor Unit Service', category: 'Indoor Unit Service', image: 'https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?auto=format&fit=crop&w=900&q=80' },
  { title: 'Commercial AC Maintenance', category: 'Commercial AC Maintenance', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80' },
];

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="AC Service Work Gallery"
        description="A professional preview of cleaning, installation, repair, indoor unit, outdoor unit, and commercial AC maintenance work."
      />
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item) => (
              <button
                type="button"
                key={item.title}
                onClick={() => setSelected(item)}
                className="group text-left"
              >
                <div className="relative overflow-hidden rounded-2xl shadow-md">
                  <img
                    src={item.image}
                    alt={`${item.title} by RS Enterprises`}
                    className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.src = 'https://images.unsplash.com/photo-1581091215367-59ab6b54511b?auto=format&fit=crop&w=900&q=80';
                    }}
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-accent-600 px-3 py-1 text-xs font-bold text-white">
                    {item.category}
                  </span>
                  <div className="absolute inset-0 flex items-center justify-center bg-primary-900/60 opacity-0 transition group-hover:opacity-100">
                    <span className="rounded-lg border-2 border-white px-4 py-2 font-bold text-white">Preview</span>
                  </div>
                </div>
                <h2 className="mt-3 text-lg font-bold text-primary-500">{item.title}</h2>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" role="dialog" aria-modal="true">
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            aria-label="Close image preview"
          >
            <HiXMark className="h-7 w-7" />
          </button>
          <div className="max-w-4xl">
            <img src={selected.image} alt={`${selected.title} preview`} className="max-h-[78vh] rounded-2xl object-contain" />
            <p className="mt-4 text-center font-bold text-white">{selected.title}</p>
          </div>
        </div>
      )}
    </>
  );
}
