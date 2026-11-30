export const BLOG_CATEGORIES = [
  {
    slug: 'home-services',
    name: 'Home Services',
    description: 'Carpenters, painters, cleaners, and everyday household specialists.',
  },
  {
    slug: 'beauty-personal-care',
    name: 'Beauty & Personal Care',
    description: 'At-home salon experts, bridal makeup artists, and personal grooming pros.',
  },
  {
    slug: 'education',
    name: 'Education',
    description: 'Local tutors, music teachers, language coaches, and skill mentors.',
  },
  {
    slug: 'events',
    name: 'Events',
    description: 'Photographers, decorators, mehndi artists, and local event planners.',
  },
  {
    slug: 'repairs-maintenance',
    name: 'Repairs & Maintenance',
    description: 'Electricians, plumbers, AC technicians, and appliance repair experts.',
  },
  {
    slug: 'handmade-products',
    name: 'Handmade Products',
    description: 'Artisans crafting custom decor, candles, pottery, and handloom goods.',
  },
  {
    slug: 'food-homemade-businesses',
    name: 'Food & Homemade Businesses',
    description: 'Home chefs, tiffin kitchens, bakers, and regional snack makers.',
  },
  {
    slug: 'professional-services',
    name: 'Professional Services',
    description: 'Tailors, boutique designers, digital branding, and independent specialists.',
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  BLOG_CATEGORIES.map((cat) => [cat.slug, cat])
);
