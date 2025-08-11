"use client"

import Link from 'next/link';
import { ArrowRight, CheckCircle, Truck, Palette, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ProductCard } from '@/components/product-card';
import { useLanguage } from '@/lib/language-context';
import { getProductsByCategory } from '@/lib/products';

export default function Home() {
  const { t } = useLanguage();
  
  const trendingProducts = getProductsByCategory('trending').slice(0, 3);
  const publicProducts = getProductsByCategory('public').slice(0, 3);
  const newProducts = getProductsByCategory('new').slice(0, 3);

  const features = [
    {
      icon: CheckCircle,
      title: 'Qualité Premium',
      description: 'Impression haute définition sur matériaux de qualité professionnelle'
    },
    {
      icon: Palette,
      title: 'Personnalisation',
      description: 'Service de design graphique et personnalisation sur mesure'
    },
    {
      icon: Truck,
      title: 'Livraison Express',
      description: 'Livraison rapide en 24-48h partout en France'
    },
    {
      icon: Phone,
      title: 'Support 7j/7',
      description: 'Équipe dédiée pour vous accompagner dans vos projets'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              {t('hero_title')}
            </h1>
            <p className="text-xl lg:text-2xl mb-8 opacity-90">
              {t('hero_subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="text-lg">
                <Link href="/boutique">
                  {t('hero_cta')}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg border-white text-white hover:bg-white hover:text-primary">
                <Link href="/personnalisation">
                  Personnaliser
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center border-0 shadow-lg animate-slide-up" style={{animationDelay: `${index * 0.1}s`}}>
                <CardContent className="p-6">
                  <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              🔥 {t('trending')}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Découvrez nos modèles les plus populaires et nos meilleures ventes
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/boutique?category=trending">
                Voir tous les produits tendance
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Public Products */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              👥 {t('public')}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Solutions adaptées pour événements publics, salons et présentations
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {publicProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/boutique?category=public">
                Voir tous les produits publics
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* New Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              ✨ {t('new')}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Innovations 2024 : découvrez nos dernières créations et technologies
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/boutique?category=new">
                Voir toutes les nouveautés
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Prêt à créer votre Roll-Up ?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Contactez notre équipe pour un devis personnalisé ou commandez directement en ligne
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link href="/personnalisation">
                Demander un devis
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <Link href="/contact">
                Nous contacter
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}