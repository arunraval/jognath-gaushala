'use client';

import Link from 'next/link';
import { useLanguage } from '@/hooks/useLanguage';
import { Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gradient-to-r from-secondary to-primary text-secondary-foreground mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4">Jognath Gaushala</h3>
            <p className="text-sm opacity-90">{t.footer.description}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">{t.footer.quickLinks}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:underline opacity-90 hover:opacity-100">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:underline opacity-90 hover:opacity-100">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:underline opacity-90 hover:opacity-100">
                  {t.nav.gallery}
                </Link>
              </li>
              <li>
                <Link href="/donate" className="hover:underline opacity-90 hover:opacity-100">
                  {t.nav.donate}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">{t.contact.title}</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Rajkot, Gujarat, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>+91 XXXX XXX XXX</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>contact@jognathgaushala.org</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground border-opacity-20 pt-8">
          <p className="text-center text-sm opacity-75">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
