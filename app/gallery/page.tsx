'use client';

import Image from 'next/image';
import { useLanguage } from '@/hooks/useLanguage';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useState } from 'react';

export default function Gallery() {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryItems = [
    { src: '/images/gallery-1.png', alt: 'Cattle at Gaushala' },
    { src: '/images/gallery-2.png', alt: 'Mother and Calf' },
    { src: '/images/gallery-3.png', alt: 'Herd of Cattle' },
    { src: '/images/hero-cattle.png', alt: 'Sacred Cattle' },
    { src: '/images/shelter.png', alt: 'Cattle Shelter' },
    { src: '/images/medical-care.png', alt: 'Medical Care' },
    { src: '/images/education.png', alt: 'Community Education' },
    { src: '/images/about-gaushala.png', alt: 'Jognath Gaushala' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            {t.gallery.title}
          </h1>
          <p className="text-lg text-muted-foreground">{t.gallery.subtitle}</p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryItems.map((item, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className="aspect-square rounded-lg overflow-hidden hover:scale-105 transition cursor-pointer border-2 border-primary/30 hover:border-primary shadow-lg hover:shadow-xl"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="bg-card rounded-lg p-8 max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <div className="relative w-full h-96 mb-6 rounded-lg overflow-hidden">
              <Image
                src={galleryItems[selectedImage].src}
                alt={galleryItems[selectedImage].alt}
                fill
                className="object-cover"
              />
            </div>
            <div className="text-center mb-6">
              <p className="text-lg font-semibold text-foreground">{galleryItems[selectedImage].alt}</p>
            </div>
            <button
              onClick={() => setSelectedImage(null)}
              className="w-full px-4 py-2 bg-primary hover:bg-accent text-primary-foreground font-bold rounded-lg transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
