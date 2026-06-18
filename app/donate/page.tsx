'use client';

import { useLanguage } from '@/hooks/useLanguage';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { DonationForm } from '@/components/DonationForm';
import { Heart } from 'lucide-react';

export default function Donate() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart size={64} className="text-primary mx-auto mb-4" />
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            {t.donate.title}
          </h1>
          <p className="text-lg text-muted-foreground">{t.donate.subtitle}</p>
        </div>
      </section>

      {/* Why Donate Section */}
      <section className="py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🐄</div>
              <h3 className="text-xl font-bold text-foreground mb-2">Shelter & Care</h3>
              <p className="text-muted-foreground">
                Your donation provides safe shelter and daily care for cattle in need.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🏥</div>
              <h3 className="text-xl font-bold text-foreground mb-2">Medical Support</h3>
              <p className="text-muted-foreground">
                Help us provide veterinary care, treatment, and vaccinations.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">📚</div>
              <h3 className="text-xl font-bold text-foreground mb-2">Community Education</h3>
              <p className="text-muted-foreground">
                Support awareness programs about animal welfare and protection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-16">
        <DonationForm />
      </section>

      {/* Impact Section */}
      <section className="py-16 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            Your Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card p-6 rounded-lg border border-border text-center">
              <div className="text-3xl font-bold text-primary mb-2">₹500</div>
              <p className="text-foreground font-medium mb-2">One Day&apos;s Meal</p>
              <p className="text-muted-foreground text-sm">Provides fresh fodder and nutrition for 5 cattle for one day</p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border text-center">
              <div className="text-3xl font-bold text-primary mb-2">₹2,000</div>
              <p className="text-foreground font-medium mb-2">Medical Check-up</p>
              <p className="text-muted-foreground text-sm">Covers veterinary examination and basic treatment</p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border text-center">
              <div className="text-3xl font-bold text-primary mb-2">₹10,000</div>
              <p className="text-foreground font-medium mb-2">Monthly Support</p>
              <p className="text-muted-foreground text-sm">Helps maintain shelter operations for the entire month</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-muted/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-lg font-bold text-foreground mb-2">Is my donation tax-deductible?</h3>
              <p className="text-muted-foreground">
                Yes, Jognath Gaushala is a registered charitable organization. You will receive a tax receipt for your donation.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-lg font-bold text-foreground mb-2">Where does my donation go?</h3>
              <p className="text-muted-foreground">
                Every rupee is used directly for shelter, medical care, nutrition, and community education programs.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-lg font-bold text-foreground mb-2">Can I donate monthly?</h3>
              <p className="text-muted-foreground">
                Absolutely! Please contact us directly to set up a recurring donation. Contact: contact@jognathgaushala.org
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
