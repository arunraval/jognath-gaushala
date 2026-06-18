'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Heart, Stethoscope, Apple, BookOpen, Bandage, Home } from 'lucide-react';

export default function Services() {
  const { t } = useLanguage();

  const services = [
    {
      icon: <Home size={40} className="text-primary" />,
      title: t.services.shelter.title,
      description: t.services.shelter.description,
    },
    {
      icon: <Stethoscope size={40} className="text-primary" />,
      title: t.services.medical.title,
      description: t.services.medical.description,
    },
    {
      icon: <Apple size={40} className="text-primary" />,
      title: t.services.nutrition.title,
      description: t.services.nutrition.description,
    },
    {
      icon: <BookOpen size={40} className="text-primary" />,
      title: t.services.education.title,
      description: t.services.education.description,
    },
    {
      icon: <Bandage size={40} className="text-primary" />,
      title: t.services.rehabilitation.title,
      description: t.services.rehabilitation.description,
    },
    {
      icon: <Heart size={40} className="text-primary" />,
      title: t.services.adoption.title,
      description: t.services.adoption.description,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            {t.services.title}
          </h1>
          <p className="text-lg text-muted-foreground">{t.services.subtitle}</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-lg border border-border hover:border-primary transition"
              >
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-foreground mb-4">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            {t.donate.subtitle}
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Your support enables us to continue providing comprehensive care to cattle in need.
          </p>
          <a
            href="/donate"
            className="inline-block px-8 py-3 bg-primary hover:bg-accent text-primary-foreground font-bold rounded-lg transition"
          >
            {t.nav.donate}
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
