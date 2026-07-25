import React, { useState, useEffect, useRef } from 'react';
import { HiXMark } from 'react-icons/hi2';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const galleryItems = [
  { id: 1, title: 'AC Deep Cleaning', category: 'Cleaning', desc: 'Before and after thorough AC cleaning service' },
  { id: 2, title: 'Indoor Unit Servicing', category: 'Servicing', desc: 'Professional indoor unit maintenance and repair' },
  { id: 3, title: 'Outdoor Unit Servicing', category: 'Servicing', desc: 'Complete outdoor unit inspection and service' },
  { id: 4, title: 'AC Installation Work', category: 'Installation', desc: 'Expert split AC installation in progress' },
  { id: 5, title: 'Commercial AC Maintenance', category: 'Commercial', desc: 'Large-scale commercial AC system maintenance' },
  { id: 6, title: 'Window AC Service', category: 'Servicing', desc: 'Professional window AC removal and servicing' },
];

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const openLightbox = (item) => {
    setSelectedImage(item);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedImage(null);
    document.body.style.overflow = '';
  };

  const navigate = (direction) => {
    const currentIndex = galleryItems.findIndex((item) => item.id === selectedImage.id);
    const newIndex = (currentIndex + direction + galleryItems.length) % galleryItems.length;
    setSelectedImage(galleryItems[newIndex]);
  };

  return (
    <section ref={sectionRef} className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <h2 className="section-heading">Before & After Gallery</h2>
          <p className="section-subheading">
            See the quality of our work through our service gallery
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              className="reveal group cursor-pointer"
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => openLightbox(item)}
            >
              <div className="relative rounded-xl overflow-hidden img-zoom">
                <div className="aspect-[4/3] bg-gradient-to-br from-primary-200 to-accent-100 flex items-center justify-center">
                  <div className="text-center p-4">
                    <p className="text-primary-500 font-medium">{item.title}</p>
                    <p className="text-gray-500 text-xs mt-1">Image Placeholder</p>
                  </div>
                </div>
                {/* Overlay */}
                <div className="absolute inset-0 bg-primary-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-medium px-4 py-2 border-2 border-white rounded-lg text-sm">
                    View
                  </span>
                </div>
                {/* Category Tag */}
                <span className="absolute top-3 left-3 px-3 py-1 bg-accent-500 text-white text-xs font-medium rounded-full">
                  {item.category}
                </span>
              </div>
              <p className="mt-2 text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && selectedImage && (
        <div
          className="lightbox-overlay"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-10"
            aria-label="Close preview"
          >
            <HiXMark className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); navigate(-1); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            aria-label="Previous image"
          >
            <FiChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-3xl w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center">
              <div className="text-center text-white">
                <p className="text-2xl font-bold">{selectedImage.title}</p>
                <p className="text-accent-200 mt-2">{selectedImage.desc}</p>
                <p className="text-gray-400 text-sm mt-2">Image Placeholder</p>
              </div>
            </div>
            <p className="text-center text-white mt-4 text-sm">
              {selectedImage.title} - {selectedImage.category}
            </p>
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); navigate(1); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            aria-label="Next image"
          >
            <FiChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}

