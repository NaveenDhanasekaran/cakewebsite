import { Product } from '../types';

export const demoProducts: Product[] = [
  {
    id: 1,
    title: 'Classic Chocolate Cake',
    slug: 'classic-chocolate-cake',
    description: 'Rich and moist chocolate cake topped with creamy chocolate ganache.',
    price_base: 499,
    images: ['https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg'],
    category: 'Birthday',
    dietary_tags: ['with egg', 'bestseller'],
    rating: 4.8,
    is_featured: true,
    metadata: {
      weight_options: [
        { label: '6-inch', price: 0 },
        { label: '8-inch', price: 200 }
      ],
      flavor_options: ['Chocolate'],
      frosting_options: ['Chocolate', 'Buttercream'],
      addons: [
        { name: 'Candles', price: 30 },
        { name: 'Chocolate Shavings', price: 60 }
      ]
    },
    created_at: new Date().toISOString()
  },
  {
    id: 2,
    title: 'Red Velvet Delight',
    slug: 'red-velvet-delight',
    description: 'Velvety smooth red velvet cake with cream cheese frosting.',
    price_base: 549,
    images: ['https://images.pexels.com/photos/1028714/pexels-photo-1028714.jpeg'],
    category: 'Birthday',
    dietary_tags: ['eggless', 'bestseller'],
    rating: 4.7,
    is_featured: true,
    metadata: {
      weight_options: [
        { label: '6-inch', price: 0 },
        { label: '8-inch', price: 220 }
      ],
      flavor_options: ['Red Velvet'],
      frosting_options: ['Cream Cheese', 'Buttercream'],
      addons: [{ name: 'Sprinkles', price: 40 }]
    },
    created_at: new Date().toISOString()
  },
  {
    id: 3,
    title: 'Black Forest Classic',
    slug: 'black-forest-classic',
    description: 'Layers of chocolate sponge, cherries, and whipped cream.',
    price_base: 519,
    images: ['https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg'],
    category: 'Birthday',
    dietary_tags: ['with egg'],
    rating: 4.6,
    is_featured: false,
    metadata: {
      weight_options: [
        { label: '6-inch', price: 0 },
        { label: '8-inch', price: 180 }
      ],
      flavor_options: ['Chocolate'],
      frosting_options: ['Whipped Cream'],
      addons: [{ name: 'Extra Cherries', price: 50 }]
    },
    created_at: new Date().toISOString()
  },
  {
    id: 4,
    title: 'Gluten-Free Vanilla',
    slug: 'gluten-free-vanilla',
    description: 'Light and fluffy gluten-free vanilla cake for special diets.',
    price_base: 599,
    images: ['https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg'],
    category: 'Special Diets',
    dietary_tags: ['gluten-free'],
    rating: 4.6,
    is_featured: false,
    metadata: {
      weight_options: [
        { label: '6-inch', price: 0 },
        { label: '8-inch', price: 150 }
      ],
      flavor_options: ['Vanilla'],
      frosting_options: ['Buttercream'],
      addons: [{ name: 'Fresh Fruits', price: 80 }]
    },
    created_at: new Date().toISOString()
  },
  {
    id: 5,
    title: 'Butterscotch Bliss',
    slug: 'butterscotch-bliss',
    description: 'Crunchy praline layers with smooth butterscotch cream.',
    price_base: 529,
    images: ['https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg'],
    category: 'Birthday',
    dietary_tags: ['with egg'],
    rating: 4.6,
    is_featured: false,
    metadata: {
      weight_options: [
        { label: '6-inch', price: 0 },
        { label: '8-inch', price: 200 }
      ],
      flavor_options: ['Butterscotch'],
      frosting_options: ['Buttercream'],
      addons: [{ name: 'Extra Praline', price: 60 }]
    },
    created_at: new Date().toISOString()
  },
  {
    id: 6,
    title: 'Assorted Cupcakes',
    slug: 'assorted-cupcakes',
    description: 'Box of 6 assorted cupcakes with mixed flavors.',
    price_base: 280,
    images: ['https://images.pexels.com/photos/1055272/pexels-photo-1055272.jpeg'],
    category: 'Bestsellers',
    dietary_tags: ['eggless'],
    rating: 4.5,
    is_featured: true,
    metadata: {
      weight_options: [
        { label: 'Box of 6', price: 0 },
        { label: 'Box of 12', price: 220 }
      ],
      flavor_options: ['Mix'],
      frosting_options: ['Buttercream'],
      addons: [{ name: 'Candles', price: 30 }]
    },
    created_at: new Date().toISOString()
  },
  {
    id: 7,
    title: 'White Forest',
    slug: 'white-forest',
    description: 'Vanilla sponge layered with whipped cream and white chocolate curls.',
    price_base: 509,
    images: ['https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg'],
    category: 'Birthday',
    dietary_tags: ['eggless'],
    rating: 4.5,
    is_featured: false,
    metadata: {
      weight_options: [
        { label: '6-inch', price: 0 },
        { label: '8-inch', price: 170 }
      ],
      flavor_options: ['Vanilla'],
      frosting_options: ['Whipped Cream'],
      addons: [{ name: 'Extra White Curls', price: 50 }]
    },
    created_at: new Date().toISOString()
  },
  {
    id: 8,
    title: 'Chocolate Truffle',
    slug: 'chocolate-truffle',
    description: 'Decadent chocolate truffle cake with rich ganache.',
    price_base: 569,
    images: ['https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg'],
    category: 'Birthday',
    dietary_tags: ['with egg'],
    rating: 4.7,
    is_featured: true,
    metadata: {
      weight_options: [
        { label: '6-inch', price: 0 },
        { label: '8-inch', price: 200 }
      ],
      flavor_options: ['Chocolate'],
      frosting_options: ['Chocolate', 'Buttercream'],
      addons: [{ name: 'Chocolate Chips', price: 40 }]
    },
    created_at: new Date().toISOString()
  }
];
