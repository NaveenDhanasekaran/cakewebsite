export interface DemoCourse {
  id: number;
  title: string;
  tagline: string;
  image: string;
  price: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string; // e.g., '4 weeks'
  sessions: string; // e.g., '8 live sessions'
  highlights: string[];
}

export const demoCourses: DemoCourse[] = [
  {
    id: 1,
    title: 'Basic Cake Baking Masterclass',
    tagline: 'Master the foundations of perfect sponges and frostings',
    image: 'https://images.unsplash.com/photo-1605807646983-377bc5a76493?q=80&w=1200&auto=format&fit=crop',
    price: 1199,
    level: 'Beginner',
    duration: '4 weeks',
    sessions: '8 live sessions',
    highlights: [
      'Oven basics & tools',
      'Sponge consistency & timing',
      'Classic buttercream & ganache',
      'Storage, transport & hygiene'
    ]
  },
  {
    id: 2,
    title: 'Advanced Decoration Techniques',
    tagline: 'Elevate your skills with modern, elegant decorating styles',
    image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=1200&auto=format&fit=crop',
    price: 1799,
    level: 'Intermediate',
    duration: '6 weeks',
    sessions: '10 live sessions',
    highlights: [
      'Piping artistry & borders',
      'Fondant handling & smoothing',
      'Sugar flowers & toppers',
      'Airbrushing & textures'
    ]
  },
  {
    id: 3,
    title: 'Wedding Cake Specialist',
    tagline: 'Design, assemble and deliver stunning tiered cakes',
    image: 'https://images.unsplash.com/photo-1523039031846-6b8c49d97a3e?q=80&w=1200&auto=format&fit=crop',
    price: 2499,
    level: 'Advanced',
    duration: '8 weeks',
    sessions: '12 live sessions',
    highlights: [
      'Structural supports & doweling',
      'Elegant tier designs',
      'Delivery & on-site assembly',
      'Client consultation & pricing'
    ]
  }
];
