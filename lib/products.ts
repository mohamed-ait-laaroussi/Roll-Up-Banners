export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  gallery: string[];
  description: string;
  category: 'trending' | 'public' | 'new';
  specifications: {
    material: string;
    support: string;
    printing: string;
    formats: string[];
  };
  tags: string[];
}

export const products: Product[] = [
  // TENDANCE Products
  {
    id: '1',
    name: 'Roll-Up Premium 85x200cm',
    price: 89.99,
    originalPrice: 120,
    image: 'https://images.pexels.com/photos/3184660/pexels-photo-3184660.jpeg',
    gallery: [
      'https://images.pexels.com/photos/3184660/pexels-photo-3184660.jpeg',
      'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
    ],
    description: 'Roll-Up banner premium avec structure aluminium robuste et impression haute définition.',
    category: 'trending',
    specifications: {
      material: 'Vinyle mat 440g/m²',
      support: 'Structure aluminium anodisé',
      printing: 'Impression numérique HD 1440dpi',
      formats: ['85x200', '100x200', '120x200']
    },
    tags: ['premium', 'aluminium', 'hd']
  },
  {
    id: '2',
    name: 'Roll-Up Eco 100x200cm',
    price: 69.99,
    image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg',
    gallery: [
      'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg',
      'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg',
    ],
    description: 'Solution économique et écologique pour vos événements et promotions.',
    category: 'trending',
    specifications: {
      material: 'Textile recyclé 300g/m²',
      support: 'Structure plastique recyclé',
      printing: 'Impression éco-responsable',
      formats: ['85x200', '100x200']
    },
    tags: ['eco', 'recyclé', 'économique']
  },
  {
    id: '3',
    name: 'Roll-Up Double Face 85x200cm',
    price: 149.99,
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
    gallery: [
      'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
      'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg',
    ],
    description: 'Roll-Up avec impression recto-verso pour une visibilité maximale.',
    category: 'trending',
    specifications: {
      material: 'Vinyle opaque 520g/m²',
      support: 'Structure aluminium renforcée',
      printing: 'Impression recto-verso HD',
      formats: ['85x200', '100x200', '120x200']
    },
    tags: ['double-face', 'visibilité', 'premium']
  },

  // PUBLIC Products
  {
    id: '4',
    name: 'Roll-Up Standard 85x200cm',
    price: 59.99,
    image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg',
    gallery: [
      'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg',
      'https://images.pexels.com/photos/3184361/pexels-photo-3184361.jpeg',
    ],
    description: 'Roll-Up standard idéal pour événements, salons et présentations.',
    category: 'public',
    specifications: {
      material: 'Vinyle blanc 400g/m²',
      support: 'Structure aluminium standard',
      printing: 'Impression numérique qualité',
      formats: ['85x200', '100x200']
    },
    tags: ['standard', 'événements', 'salon']
  },
  {
    id: '5',
    name: 'Roll-Up Compact 60x160cm',
    price: 49.99,
    image: 'https://images.pexels.com/photos/3184394/pexels-photo-3184394.jpeg',
    gallery: [
      'https://images.pexels.com/photos/3184394/pexels-photo-3184394.jpeg',
      'https://images.pexels.com/photos/3184395/pexels-photo-3184395.jpeg',
    ],
    description: 'Format compact parfait pour espaces réduits et comptoirs.',
    category: 'public',
    specifications: {
      material: 'Vinyle mat 380g/m²',
      support: 'Structure compacte légère',
      printing: 'Impression standard',
      formats: ['60x160', '80x180']
    },
    tags: ['compact', 'leger', 'comptoir']
  },
  {
    id: '6',
    name: 'Roll-Up Extérieur 100x200cm',
    price: 99.99,
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
    gallery: [
      'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
      'https://images.pexels.com/photos/3184466/pexels-photo-3184466.jpeg',
    ],
    description: 'Roll-Up résistant aux intempéries pour usage extérieur.',
    category: 'public',
    specifications: {
      material: 'Bâche PVC 650g/m²',
      support: 'Structure renforcée anti-vent',
      printing: 'Impression UV résistante',
      formats: ['100x200', '120x200']
    },
    tags: ['extérieur', 'résistant', 'anti-vent']
  },

  // NOUVEAUX Products
  {
    id: '7',
    name: 'Roll-Up LED Éclairé 85x200cm',
    price: 199.99,
    image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg',
    gallery: [
      'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg',
      'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg',
    ],
    description: 'Innovation 2024 : Roll-Up avec éclairage LED intégré pour un impact visuel maximal.',
    category: 'new',
    specifications: {
      material: 'Textile translucide 350g/m²',
      support: 'Structure avec éclairage LED',
      printing: 'Impression spéciale rétro-éclairée',
      formats: ['85x200', '100x200']
    },
    tags: ['LED', 'éclairé', 'innovation', 'nouveau']
  },
  {
    id: '8',
    name: 'Roll-Up Modulaire Connect',
    price: 179.99,
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg',
    gallery: [
      'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg',
      'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
    ],
    description: 'Système modulaire permettant de connecter plusieurs Roll-Up ensemble.',
    category: 'new',
    specifications: {
      material: 'Vinyle premium 480g/m²',
      support: 'Structure modulaire connectible',
      printing: 'Impression panoramique HD',
      formats: ['85x200', '100x200']
    },
    tags: ['modulaire', 'connectible', 'panoramique', 'nouveau']
  },
  {
    id: '9',
    name: 'Roll-Up Bio Écologique',
    price: 79.99,
    image: 'https://images.pexels.com/photos/3184361/pexels-photo-3184361.jpeg',
    gallery: [
      'https://images.pexels.com/photos/3184361/pexels-photo-3184361.jpeg',
      'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg',
    ],
    description: 'Roll-Up 100% écologique avec matériaux biosourcés et encres végétales.',
    category: 'new',
    specifications: {
      material: 'Textile bio 320g/m²',
      support: 'Bambou et aluminium recyclé',
      printing: 'Encres végétales certifiées',
      formats: ['85x200', '100x200']
    },
    tags: ['bio', 'écologique', 'végétal', 'nouveau']
  }
];

export const getProductsByCategory = (category: 'trending' | 'public' | 'new') => {
  return products.filter(product => product.category === category);
};

export const getProductById = (id: string) => {
  return products.find(product => product.id === id);
};

export const searchProducts = (query: string) => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(product =>
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
};