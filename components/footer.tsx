"use client"

import Link from 'next/link';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">RB</span>
              </div>
              <span className="font-bold text-xl">Roll-Banners</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Spécialiste en impression et personnalisation de Roll-up banners professionnels.
            </p>
            <div className="flex space-x-2">
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">Liens rapides</h3>
            <div className="space-y-2">
              <Link href="/boutique" className="block text-sm text-muted-foreground hover:text-primary">
                {t('shop')}
              </Link>
              <Link href="/personnalisation" className="block text-sm text-muted-foreground hover:text-primary">
                {t('customization')}
              </Link>
              <Link href="/formats" className="block text-sm text-muted-foreground hover:text-primary">
                {t('formats')}
              </Link>
              <Link href="/faq" className="block text-sm text-muted-foreground hover:text-primary">
                {t('faq')}
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold">Services</h3>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Impression numérique HD</p>
              <p className="text-sm text-muted-foreground">Personnalisation graphique</p>
              <p className="text-sm text-muted-foreground">Livraison express</p>
              <p className="text-sm text-muted-foreground">Support technique</p>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>06 09 06 20 78</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>contact@roll-banners.com</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Paris, France</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; 2024 Roll-Banners. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}