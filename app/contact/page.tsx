'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            {t.contact.title}
          </h1>
          <p className="text-lg text-muted-foreground">{t.contact.subtitle}</p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Address */}
            <div className="bg-card p-8 rounded-lg border border-border">
              <div className="flex items-start gap-4">
                <MapPin size={32} className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{t.contact.address}</h3>
                  <p className="text-muted-foreground text-lg">
                    Jognath Gaushala
                    <br />
                    Rajkot, Gujarat
                    <br />
                    India
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-card p-8 rounded-lg border border-border">
              <div className="flex items-start gap-4">
                <Phone size={32} className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{t.contact.phone}</h3>
                  <p className="text-muted-foreground text-lg">
                    +91 XXXX XXX XXX
                    <br />
                    <span className="text-sm">Available during business hours</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-card p-8 rounded-lg border border-border">
              <div className="flex items-start gap-4">
                <Mail size={32} className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{t.contact.email}</h3>
                  <p className="text-muted-foreground text-lg">
                    contact@jognathgaushala.org
                    <br />
                    <span className="text-sm">We reply within 24 hours</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-card p-8 rounded-lg border border-border">
              <div className="flex items-start gap-4">
                <Clock size={32} className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{t.contact.hours}</h3>
                  <p className="text-muted-foreground text-lg">
                    Monday - Sunday
                    <br />
                    6:00 AM - 6:00 PM IST
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-muted rounded-lg h-96 flex items-center justify-center border border-border mb-12">
            <div className="text-center">
              <MapPin size={48} className="text-primary mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">Map Integration Coming Soon</p>
              <p className="text-muted-foreground text-sm">Rajkot, Gujarat, India</p>
            </div>
          </div>

          {/* Quick Message Form */}
          <div className="bg-card p-8 rounded-lg border border-border">
            <h2 className="text-3xl font-bold text-foreground mb-6">{t.contact.quickContact}</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  {t.contact.name}
                </label>
                <input
                  type="text"
                  placeholder={t.contact.name}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  {t.contact.email}
                </label>
                <input
                  type="email"
                  placeholder={t.contact.email}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  {t.contact.message}
                </label>
                <textarea
                  placeholder={t.contact.message}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground min-h-32 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary hover:bg-accent text-primary-foreground font-bold py-3 rounded-lg transition"
              >
                {t.contact.send}
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
