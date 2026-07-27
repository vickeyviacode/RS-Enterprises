import React, { useState, useEffect, useRef } from 'react';

const galleryItems = [
  {
    id: 1,
    category: "Cleaning",
    title: "AC Deep Cleaning",
    desc: "Before and after thorough AC cleaning service",
    video: "/gallery-videos/ac-deep-cleaning.mp4",
  },
  {
    id: 2,
    category: "Servicing",
    title: "Indoor Unit Servicing",
    desc: "Professional indoor unit maintenance and repair",
    video: "/gallery-videos/indoor-unit-servicing.mp4",
  },
  {
    id: 3,
    category: "Servicing",
    title: "Outdoor Unit Servicing",
    desc: "Complete outdoor unit inspection and service",
    video: "/gallery-videos/outdoor-unit-servicing.mp4",
  },
  {
    id: 4,
    category: "Installation",
    title: "AC Installation Work",
    desc: "Professional AC installation for homes and offices",
    video: "/gallery-videos/ac-installation-work.mp4",
  },
  {
    id: 5,
    category: "Commercial",
    title: "Commercial AC Maintenance",
    desc: "Reliable maintenance for commercial AC systems",
    video: "/gallery-videos/commercial-ac-maintenance.mp4",
  },
  {
    id: 6,
    category: "Servicing",
    title: "Window AC Service",
    desc: "Complete window AC inspection, cleaning, and repair",
    video: "/gallery-videos/window-ac-service.mp4",
  },
];

export default function GalleryPreview() {
  const videoRefs = useRef([]);
  const sectionRef = useRef(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState(null);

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

  const handleMobileVideoToggle = (index, e) => {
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
    <section ref={sectionRef} className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <h2 className="section-heading">Before &amp; After Gallery</h2>
          <p className="section-subheading">
            See the quality of our work through our service gallery
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              className="reveal cursor-pointer"
              style={{ transitionDelay: `${index * 100}ms` }}
              onMouseEnter={() => playVideo(index)}
              onMouseLeave={() => stopVideo(index)}
              onClick={(e) => handleMobileVideoToggle(index, e)}
            >
              <div className="relative w-full h-80 overflow-hidden rounded-2xl bg-black">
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
                  className="w-full h-full object-cover"
                />
                
                {/* Fallback area if video fails to load */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-800 text-white hidden">
                  <span className="text-sm font-medium">Video unavailable</span>
                </div>

                {/* Category badge — above video */}
                <span className="absolute top-3 left-3 z-10 px-3 py-1 bg-accent-500 text-white text-xs font-medium rounded-full">
                  {item.category}
                </span>
              </div>

              {/* Card text */}
              <p className="mt-2 font-semibold text-primary-500 text-base">{item.title}</p>
              <p className="mt-1 text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
