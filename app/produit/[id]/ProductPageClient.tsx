"use client"

import { useState } from 'react';
import { ShoppingCart, Heart, Share2, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCart } from '@/lib/cart-context';
import { useLanguage } from '@/lib/language-context';
import { toast } from '@/hooks/use-toast';

// Type pour le produit - adaptez selon votre interface
interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  gallery: string[];
  category: string;
  tags: string[];
  specifications: {
    material: string;
    support: string;
    printing: string;
    formats: string[];
  };
}

interface ProductPageClientProps {
  product: Product;
}

export default function ProductPageClient({ product }: ProductPageClientProps) {
  const { t } = useLanguage();
  const { addItem } = useCart();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedFormat, setSelectedFormat] = useState('');
  const [customFile, setCustomFile] = useState<File | null>(null);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    if (!selectedFormat) {
      toast({
        title: "Format requis",
        description: "Veuillez sélectionner un format avant d'ajouter au panier",
        variant: "destructive"
      });
      return;
    }

    addItem({
      id: `${product.id}-${selectedFormat}`,
      name: product.name,
      price: product.price,
      image: product.image,
      format: selectedFormat,
      customFile: customFile || undefined,
    });

    toast({
      title: "Produit ajouté",
      description: `${product.name} (${selectedFormat}) ajouté au panier`,
    });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
      if (!allowedTypes.includes(file.type)) {
        toast({
          title: "Format non supporté",
          description: "Veuillez uploader un fichier JPG, PNG ou PDF",
          variant: "destructive"
        });
        return;
      }

      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "Fichier trop volumineux",
          description: "La taille maximum autorisée est de 10MB",
          variant: "destructive"
        });
        return;
      }

      setCustomFile(file);
      toast({
        title: "Fichier uploadé",
        description: `${file.name} a été uploadé avec succès`,
      });
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === product.gallery.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? product.gallery.length - 1 : prev - 1
    );
  };

  const getCategoryBadge = (category: string) => {
    const badges = {
      trending: { text: t('trending'), variant: 'default' as const },
      public: { text: t('public'), variant: 'secondary' as const },
      new: { text: t('new'), variant: 'destructive' as const },
    };
    return badges[category as keyof typeof badges] || badges.public;
  };

  const categoryBadge = getCategoryBadge(product.category);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
            <img
              src={product.gallery[currentImageIndex]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.gallery.length > 1 && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  className="absolute left-4 top-1/2 transform -translate-y-1/2"
                  onClick={prevImage}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2"
                  onClick={nextImage}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </>
            )}
            <div className="absolute top-4 left-4">
              <Badge variant={categoryBadge.variant}>
                {categoryBadge.text}
              </Badge>
            </div>
          </div>
          
          {/* Thumbnail Navigation */}
          {product.gallery.length > 1 && (
            <div className="flex space-x-2 overflow-x-auto">
              {product.gallery.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    currentImageIndex === index ? 'border-primary' : 'border-muted'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold mb-2">{product.name}</h1>
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-2">
                <span className="text-3xl font-bold text-primary">
                  {product.price.toFixed(2)}€
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    {product.originalPrice.toFixed(2)}€
                  </span>
                )}
              </div>
              {product.originalPrice && (
                <Badge variant="destructive">
                  -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                </Badge>
              )}
            </div>
            <p className="text-muted-foreground text-lg">{product.description}</p>
          </div>

          {/* Format Selection */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="format">Format *</Label>
              <Select value={selectedFormat} onValueChange={setSelectedFormat}>
                <SelectTrigger id="format">
                  <SelectValue placeholder="Sélectionnez un format" />
                </SelectTrigger>
                <SelectContent>
                  {product.specifications.formats.map((format) => (
                    <SelectItem key={format} value={format}>
                      {format}cm
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* File Upload */}
            <div>
              <Label htmlFor="custom-file">Fichier personnalisé (optionnel)</Label>
              <div className="mt-2">
                <Input
                  id="custom-file"
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf"
                  onChange={handleFileUpload}
                  className="cursor-pointer"
                />
                {customFile && (
                  <p className="text-sm text-muted-foreground mt-2">
                    📎 {customFile.name} ({(customFile.size / 1024 / 1024).toFixed(2)} MB)
                  </p>
                )}
                <p className="text-xs text-muted-foreground mt-1">
                  Formats acceptés : JPG, PNG, PDF (max 10MB)
                </p>
              </div>
            </div>

            {/* Quantity */}
            <div>
              <Label htmlFor="quantity">Quantité</Label>
              <div className="flex items-center space-x-2 mt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </Button>
                <Input
                  id="quantity"
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-20 text-center"
                  min="1"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </Button>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-4">
            <Button onClick={handleAddToCart} size="lg" className="w-full">
              <ShoppingCart className="h-5 w-5 mr-2" />
              {t('add_to_cart')} - {(product.price * quantity).toFixed(2)}€
            </Button>
            
            <div className="flex space-x-2">
              <Button variant="outline" size="lg" className="flex-1">
                <Heart className="h-5 w-5 mr-2" />
                Favoris
              </Button>
              <Button variant="outline" size="lg" className="flex-1">
                <Share2 className="h-5 w-5 mr-2" />
                Partager
              </Button>
            </div>
          </div>

          {/* Quick Info */}
          <div className="border rounded-lg p-4 space-y-2 bg-muted/30">
            <div className="flex justify-between">
              <span className="font-medium">Livraison :</span>
              <span>24-48h</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Garantie :</span>
              <span>2 ans</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Support :</span>
              <span>7j/7</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="mt-16">
        <Tabs defaultValue="specifications" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="specifications">Spécifications</TabsTrigger>
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="delivery">Livraison</TabsTrigger>
          </TabsList>
          
          <TabsContent value="specifications" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Caractéristiques techniques</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">Matériau :</span>
                    <span>{product.specifications.material}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Support :</span>
                    <span>{product.specifications.support}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Impression :</span>
                    <span>{product.specifications.printing}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Formats disponibles :</span>
                    <span>{product.specifications.formats.join(', ')}cm</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="description" className="mt-6">
            <div className="prose max-w-none">
              <p className="text-lg leading-relaxed">{product.description}</p>
              <p className="mt-4">
                Ce Roll-up banner est conçu pour répondre aux besoins professionnels les plus exigeants. 
                Fabriqué avec des matériaux de première qualité, il garantit une excellente durabilité 
                et une présentation impeccable de vos visuels.
              </p>
              <p className="mt-4">
                L'impression haute définition assure des couleurs vives et des détails nets, 
                tandis que la structure robuste permet une utilisation répétée en toute sécurité. 
                Idéal pour salons, événements, points de vente et présentations professionnelles.
              </p>
            </div>
          </TabsContent>
          
          <TabsContent value="delivery" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Délais de livraison</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>France métropolitaine :</span>
                    <span className="font-medium">24-48h</span>
                  </div>
                  <div className="flex justify-between">
                    <span>DOM-TOM :</span>
                    <span className="font-medium">3-5 jours</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Europe :</span>
                    <span className="font-medium">2-4 jours</span>
                  </div>
                  <div className="flex justify-between">
                    <span>International :</span>
                    <span className="font-medium">5-10 jours</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Frais de port</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Commande &gt; 100€ :</span>
                    <span className="font-medium text-green-600">Gratuit</span>
                  </div>
                  <div className="flex justify-between">
                    <span>France métropolitaine :</span>
                    <span className="font-medium">9,90€</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Europe :</span>
                    <span className="font-medium">19,90€</span>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}