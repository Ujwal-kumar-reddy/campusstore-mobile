export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: 'reading',
    name: 'Reading Room',
    image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=480&fit=crop',
  },
  {
    id: 'notebooks',
    name: 'Lecture Notebooks',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=480&fit=crop',
  },
  {
    id: 'coffee',
    name: 'Canteen Coffee',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=480&fit=crop',
  },
  {
    id: 'backpacks',
    name: 'Campus Backpacks',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=480&fit=crop',
  },
];
