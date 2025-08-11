import { notFound } from 'next/navigation';
import { getProductById } from '@/lib/products';
import ProductPageClient from './ProductPageClient';

interface ProductPageProps {
  params: {
    id: string;
  };
}

// Fonction obligatoire pour la génération statique
export async function generateStaticParams() {
  // Définissez manuellement tous les IDs de vos produits
  const productIds = [
    '1', '2', '3', '4', '5', // Remplacez par vos vrais IDs de produits
    // Exemple : 'roll-up-banner', 'kakemono-standard', etc.
  ];

  return productIds.map((id) => ({
    id: id,
  }));
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  // Passer les données du produit au composant client
  return <ProductPageClient product={product} />;
}