export interface DemoPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  published_at: string;
  tags: string[];
}

export const demoPosts: DemoPost[] = [
  {
    id: 1,
    title: '5 Tips for a Perfect Chocolate Cake',
    slug: 'tips-perfect-chocolate-cake',
    excerpt: 'From batter consistency to baking time — master the essentials for a moist, rich cake every time.',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1200&auto=format&fit=crop',
    published_at: new Date().toISOString(),
    tags: ['baking', 'chocolate']
  },
  {
    id: 2,
    title: 'Choosing the Right Wedding Cake',
    slug: 'choosing-right-wedding-cake',
    excerpt: 'Design, tiers, flavors and delivery — everything to help you plan the perfect centerpiece.',
    image: 'https://images.unsplash.com/photo-1511690078903-71dc5a59c4e4?q=80&w=1200&auto=format&fit=crop',
    published_at: new Date().toISOString(),
    tags: ['wedding', 'guide']
  },
  {
    id: 3,
    title: 'Eggless Baking: Pro Techniques',
    slug: 'eggless-baking-pro-techniques',
    excerpt: 'Binders, moisture and lift — learn how to bake delicious eggless cakes like a pro.',
    image: 'https://images.unsplash.com/photo-1723414988846-0f6c738ee5bc?q=80&w=1200&auto=format&fit=crop',
    published_at: new Date().toISOString(),
    tags: ['eggless', 'how-to']
  }
];
