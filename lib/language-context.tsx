"use client"

import React, { createContext, useContext, useState } from 'react';

type Language = 'fr' | 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  fr: {
    // Navigation
    home: 'Accueil',
    shop: 'Boutique',
    customization: 'Personnalisation',
    about: 'À propos',
    contact: 'Contact',
    formats: 'Formats',
    faq: 'FAQ',
    
    // Home page
    hero_title: 'Roll-Up Banners Professionnels',
    hero_subtitle: 'Impression haute qualité, personnalisation sur mesure',
    hero_cta: 'Voir tous les Roll-Up',
    trending: 'TENDANCE',
    public: 'PUBLIC',
    new: 'NOUVEAUX',
    
    // Products
    add_to_cart: 'Ajouter au panier',
    view_details: 'Voir détails',
    price_from: 'À partir de',
    
    // Cart
    cart: 'Panier',
    checkout: 'Commander',
    total: 'Total',
    empty_cart: 'Votre panier est vide',
    
    // Common
    search: 'Rechercher...',
    filter: 'Filtrer',
    sort: 'Trier',
    loading: 'Chargement...',
  },
  en: {
    // Navigation
    home: 'Home',
    shop: 'Shop',
    customization: 'Customization',
    about: 'About',
    contact: 'Contact',
    formats: 'Formats',
    faq: 'FAQ',
    
    // Home page
    hero_title: 'Professional Roll-Up Banners',
    hero_subtitle: 'High quality printing, custom design',
    hero_cta: 'View all Roll-Ups',
    trending: 'TRENDING',
    public: 'PUBLIC',
    new: 'NEW',
    
    // Products
    add_to_cart: 'Add to Cart',
    view_details: 'View Details',
    price_from: 'From',
    
    // Cart
    cart: 'Cart',
    checkout: 'Checkout',
    total: 'Total',
    empty_cart: 'Your cart is empty',
    
    // Common
    search: 'Search...',
    filter: 'Filter',
    sort: 'Sort',
    loading: 'Loading...',
  },
  ar: {
    // Navigation
    home: 'الرئيسية',
    shop: 'المتجر',
    customization: 'التخصيص',
    about: 'حولنا',
    contact: 'اتصل بنا',
    formats: 'الأحجام',
    faq: 'الأسئلة الشائعة',
    
    // Home page
    hero_title: 'لافتات رول اب احترافية',
    hero_subtitle: 'طباعة عالية الجودة، تصميم مخصص',
    hero_cta: 'عرض جميع الرول اب',
    trending: 'الأكثر رواجاً',
    public: 'عام',
    new: 'جديد',
    
    // Products
    add_to_cart: 'أضف للسلة',
    view_details: 'عرض التفاصيل',
    price_from: 'من',
    
    // Cart
    cart: 'السلة',
    checkout: 'الدفع',
    total: 'المجموع',
    empty_cart: 'سلتك فارغة',
    
    // Common
    search: 'بحث...',
    filter: 'تصفية',
    sort: 'ترتيب',
    loading: 'جاري التحميل...',
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('fr');

  const t = (key: string) => {
    return translations[language][key as keyof typeof translations['fr']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};