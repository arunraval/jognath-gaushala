'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/hooks/useLanguage';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Heart, Shield, Users } from 'lucide-react';

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="flex-grow bg-gradient-to-b from-primary/15 via-accent/10 to-secondary/5 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/images/hero-cattle.png"
            alt="Cattle at Jognath Gaushala"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center relative z-10">
          <div className="mb-8">
            <Image
              src="/images/hero-cattle.png"
              alt="Sacred Cattle"
              width={200}
              height={150}
              className="mx-auto rounded-lg shadow-lg"
            />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
            {t.home.heroTitle}
          </h1>
          <p className="text-xl text-muted-foreground mb-6 max-w-2xl mx-auto text-balance">
            {t.home.heroSubtitle}
          </p>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            {t.home.tagline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/donate"
              className="inline-block px-8 py-3 bg-primary hover:bg-accent text-primary-foreground font-bold rounded-lg transition text-center"
            >
              {t.home.donateButton}
            </Link>
            <Link
              href="/about"
              className="inline-block px-8 py-3 bg-secondary hover:bg-accent text-secondary-foreground font-bold rounded-lg transition text-center"
            >
              {t.home.aboutPreview}
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-secondary/10 to-accent/10 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            {t.home.statsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">250+</div>
              <p className="text-lg text-muted-foreground font-semibold">{t.about.cattleSaved}</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-secondary mb-2">50+</div>
              <p className="text-lg text-muted-foreground font-semibold">{t.about.peopleInvolved}</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-accent mb-2">15+</div>
              <p className="text-lg text-muted-foreground font-semibold">{t.about.yearsOfService}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            {t.services.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-card p-6 rounded-lg border-2 border-primary/30 hover:border-primary hover:shadow-lg transition hover:bg-primary/5 overflow-hidden">
              <Image
                src="/images/shelter.png"
                alt="Shelter Service"
                width={300}
                height={200}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
              <Heart className="text-primary mb-4" size={32} />
              <h3 className="text-xl font-bold text-foreground mb-2">{t.services.shelter.title}</h3>
              <p className="text-muted-foreground">{t.services.shelter.description}</p>
            </div>
            <div className="bg-card p-6 rounded-lg border-2 border-secondary/30 hover:border-secondary hover:shadow-lg transition hover:bg-secondary/5 overflow-hidden">
              <Image
                src="/images/medical-care.png"
                alt="Medical Care"
                width={300}
                height={200}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
              <Shield className="text-secondary mb-4" size={32} />
              <h3 className="text-xl font-bold text-foreground mb-2">{t.services.medical.title}</h3>
              <p className="text-muted-foreground">{t.services.medical.description}</p>
            </div>
            <div className="bg-card p-6 rounded-lg border-2 border-accent/30 hover:border-accent hover:shadow-lg transition hover:bg-accent/5 overflow-hidden">
              <Image
                src="/images/education.png"
                alt="Education"
                width={300}
                height={200}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
              <Users className="text-accent mb-4" size={32} />
              <h3 className="text-xl font-bold text-foreground mb-2">{t.services.education.title}</h3>
              <p className="text-muted-foreground">{t.services.education.description}</p>
            </div>
          </div>
          <div className="text-center">
            <Link
              href="/services"
              className="inline-block px-8 py-3 bg-primary hover:bg-accent text-primary-foreground font-bold rounded-lg transition"
            >
              {t.home.servicesPreview}
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-16 bg-gradient-to-b from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            {t.home.recentGallery}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="aspect-square rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
              <Image
                src="/images/gallery-1.png"
                alt="Cattle at Gaushala"
                width={400}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
              <Image
                src="/images/gallery-2.png"
                alt="Mother and Calf"
                width={400}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
              <Image
                src="/images/gallery-3.png"
                alt="Herd of Cattle"
                width={400}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="text-center">
            <Link
              href="/gallery"
              className="inline-block px-8 py-3 bg-primary hover:bg-accent text-primary-foreground font-bold rounded-lg transition"
            >
              {t.nav.gallery}
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
