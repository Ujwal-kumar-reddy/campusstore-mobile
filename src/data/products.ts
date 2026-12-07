export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'hobbit', categoryId: 'reading', name: 'The Hobbit',
    price: 349, quantity: '1 paperback',
    image: 'https://covers.openlibrary.org/b/isbn/9780261103344-M.jpg',
  },
  {
    id: 'atomic-habits', categoryId: 'reading', name: 'Atomic Habits',
    price: 499, quantity: '1 paperback',
    image: 'https://covers.openlibrary.org/b/isbn/9781847941831-M.jpg',
  },
  {
    id: 'lecture-pad', categoryId: 'notebooks', name: 'Lecture Notes Pad',
    price: 65, quantity: 'A5 · 120 pages',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&fit=crop',
  },
  {
    id: 'revision-journal', categoryId: 'notebooks', name: 'Revision Journal',
    price: 110, quantity: 'A5 · 192 pages',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&fit=crop',
  },
  {
    id: 'coffee-beans', categoryId: 'coffee', name: 'Campus Blend Coffee Beans',
    price: 245, quantity: '250 g pouch',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400&fit=crop',
  },
  {
    id: 'latte', categoryId: 'coffee', name: 'Study Break Latte',
    price: 75, quantity: '1 cup · 200 ml',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&fit=crop',
  },
  {
    id: 'daypack', categoryId: 'backpacks', name: 'Lecture Daypack',
    price: 699, quantity: '1 bag · 18 L',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&fit=crop',
  },
  {
    id: 'commuter', categoryId: 'backpacks', name: 'Campus Commuter Pack',
    price: 1199, quantity: '1 bag · 25 L',
    image: 'https://images.unsplash.com/photo-1622260614153-03223fb72052?w=400&fit=crop',
  },
];
