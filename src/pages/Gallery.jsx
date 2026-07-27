import React, { useState, useRef } from 'react';
import PageHeader from '../components/PageHeader';

const galleryItems = [
  {
    video: '/gallery/ac-cleaning.mp4',
    title: 'AC Deep Cleaning',
    subtitle: 'Professional Coil Washing'
  },
  {
    video: '/gallery/ac-installation.mp4',
    title: 'Split AC Installation',
    subtitle: 'Neat & Secure Installation'
  },
  {
    video: '/gallery/repair-visit.mp4',
    title: 'AC Repair Service',
    subtitle: 'Quick Fault Diagnosis'
  },
  {
    video: '/gallery/indoor-service.mp4',
    title: 'Outdoor Unit Service',
    subtitle: 'Complete Outdoor Maintenance'
  },
  {
    video: '/gallery/outdoor-service.mp4',
    title: 'Indoor Unit Service',
    subtitle: 'Cooling Performance Check'
  },
  {
    video: '/gallery/commercial-maintenance.mp4',
    title: 'Commercial AC Maintenance',
    subtitle: 'Office & Industrial Service'
  },
];

export default function Gallery() {
  const videoRefs = useRef([]);
  const [activeVideoIndex, setActiveVideoIndex] = useState(null);

  const playVideo = (index) => {
    videoRefs.current.forEach((video, videoIndex) => {
      if (!video) return;
      if (videoIndex !== index) {
        video.pause();
        video.currentTime = 0;
      }
    });

    const selectedVideo = videoRefs.current[index];
    if (selectedVideo) {
      selectedVideo.currentTime = 0;
      selectedVideo.play().catch((err) => {
        console.warn('Video play failed:', err);
      });
      setActiveVideoIndex(index);
    }
  };

  const stopVideo = (index) => {
    const selectedVideo = videoRefs.current[index];
    if (selectedVideo) {
      selectedVideo.pause();
      selectedVideo.currentTime = 0;
      if (activeVideoIndex === index) {
        setActiveVideoIndex(null);
      }
    }
  };

  const handleTouchToggle = (index, e) => {
    e.stopPropagation();
    if (activeVideoIndex === index) {
      stopVideo(index);
    } else {
      playVideo(index);
    }
  };

  const handleVideoError = (e, videoUrl) => {
    console.error(`Video unavailable: ${videoUrl}`);
    e.target.style.display = 'none';
    const fallback = e.target.nextElementSibling;
    if (fallback) {
      fallback.style.display = 'flex';
    }
  };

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
            {galleryItems.map((item, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-black shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer"
                onMouseEnter={() => playVideo(index)}
                onMouseLeave={() => stopVideo(index)}
                onClick={(e) => handleTouchToggle(index, e)}
              >
                <video
                  ref={(element) => {
                    videoRefs.current[index] = element;
                  }}
                  src={`${item.video}#t=0.001`}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  disablePictureInPicture
                  onError={(e) => handleVideoError(e, item.video)}
                  className="block h-80 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-5 pb-5 pt-20 transition-all duration-300">
                  <h3 className="text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-200">
                    {item.subtitle}
                  </p>
                </div>

                {/* Fallback area if video fails to load */}
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-gray-800 text-white hidden z-10">
                  <span className="text-sm font-medium">Video unavailable</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
