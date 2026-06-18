'use client';

import Image from 'next/image';
import { useLanguage } from '@/hooks/useLanguage';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-12">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
                {t.about.title}
              </h1>
              <p className="text-lg text-muted-foreground">{t.about.visionTitle}</p>
            </div>
            <div className="relative h-80">
              <Image
                src="/images/about-gaushala.png"
                alt="Jognath Gaushala"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card p-8 rounded-lg border border-border mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">{t.about.missionTitle}</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{t.about.mission}</p>
          </div>

          <div className="bg-card p-8 rounded-lg border border-border mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">{t.about.visionTitle}</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{t.about.vision}</p>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16 bg-muted/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card p-8 rounded-lg border border-border">
            <h2 className="text-3xl font-bold text-foreground mb-4">{t.about.historyTitle}</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{t.about.history}</p>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            {t.about.impactTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-lg border-2 border-primary/30 text-center hover:border-primary transition">
              <div className="text-5xl font-bold text-primary mb-2">250+</div>
              <p className="text-lg text-muted-foreground font-semibold">{t.about.cattleSaved}</p>
            </div>
            <div className="bg-card p-8 rounded-lg border-2 border-secondary/30 text-center hover:border-secondary transition">
              <div className="text-5xl font-bold text-secondary mb-2">50+</div>
              <p className="text-lg text-muted-foreground font-semibold">{t.about.peopleInvolved}</p>
            </div>
            <div className="bg-card p-8 rounded-lg border-2 border-accent/30 text-center hover:border-accent transition">
              <div className="text-5xl font-bold text-accent mb-2">15+</div>
              <p className="text-lg text-muted-foreground font-semibold">{t.about.yearsOfService}</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
