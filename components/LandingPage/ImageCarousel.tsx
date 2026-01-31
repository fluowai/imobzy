import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Thumbs, Zoom, Autoplay } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/thumbs';
import 'swiper/css/zoom';

interface ImageCarouselProps {
  images: string[];
  title: string;
  autoplay?: boolean;
  showThumbs?: boolean;
}

export const ImageCarousel: React.FC<ImageCarouselProps> = ({
  images,
  title,
  autoplay = false,
  showThumbs = true,
}) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const handleImageClick = (index: number) => {
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  return (
    <>
      {/* Main Carousel */}
      <div className="relative w-full">
        <Swiper
          modules={[Navigation, Pagination, Thumbs, Zoom, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          thumbs={showThumbs ? { swiper: thumbsSwiper } : undefined}
          zoom={true}
          autoplay={autoplay ? { delay: 5000, disableOnInteraction: false } : false}
          loop={images.length > 1}
          className="w-full h-[70vh] rounded-none"
        >
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              <div 
                className="relative w-full h-full bg-slate-900 cursor-pointer overflow-hidden"
                onClick={() => handleImageClick(index)}
              >
                {/* Blurred Background */}
                <img
                  src={image}
                  className="absolute inset-0 w-full h-full object-cover blur-3xl opacity-40 scale-125 pointer-events-none"
                  alt=""
                />
                
                {/* Main Image with Zoom Support */}
                <div className="swiper-zoom-container relative z-10 w-full h-full flex items-center justify-center p-4">
                  <img
                    src={image}
                    alt={`${title} - Foto ${index + 1}`}
                    className="max-w-full max-h-full object-contain shadow-2xl"
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Image Counter */}
        <div className="absolute bottom-8 right-8 z-10 bg-black/70 text-white px-4 py-2 rounded-lg font-bold">
          {images.length} {images.length === 1 ? 'Foto' : 'Fotos'}
        </div>
      </div>

      {/* Thumbnails */}
      {showThumbs && images.length > 1 && (
        <div className="mt-4 px-8">
          <Swiper
            onSwiper={setThumbsSwiper}
            modules={[Thumbs]}
            spaceBetween={12}
            slidesPerView="auto"
            watchSlidesProgress
            className="thumbs-swiper"
          >
            {images.map((image, index) => (
              <SwiperSlide key={index} className="!w-24 !h-24 cursor-pointer">
                <img
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover rounded-lg hover:opacity-75 transition-opacity"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}

      {/* Lightbox */}
      {isLightboxOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-4 right-4 text-white text-4xl hover:text-gray-300 z-10"
          >
            ×
          </button>
          
          <Swiper
            modules={[Navigation, Pagination, Zoom]}
            navigation
            pagination={{ clickable: true }}
            zoom={true}
            initialSlide={lightboxIndex}
            className="w-full h-full"
            onClick={(e) => e.stopPropagation()}
          >
            {images.map((image, index) => (
              <SwiperSlide key={index}>
                <div className="swiper-zoom-container w-full h-full flex items-center justify-center">
                  <img
                    src={image}
                    alt={`${title} - Foto ${index + 1}`}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}

      <style>{`
        .swiper-button-next,
        .swiper-button-prev {
          color: white;
          background: rgba(0, 0, 0, 0.5);
          width: 50px;
          height: 50px;
          border-radius: 50%;
        }

        .swiper-button-next:after,
        .swiper-button-prev:after {
          font-size: 20px;
        }

        .swiper-pagination-bullet {
          background: white;
          opacity: 0.7;
        }

        .swiper-pagination-bullet-active {
          opacity: 1;
          background: white;
        }

        .swiper-slide-thumb-active {
          opacity: 1;
          border: 3px solid #10b981;
          border-radius: 0.5rem;
        }
      `}</style>
    </>
  );
};
