
import { PlaceHolderImages } from './placeholder-images';

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Sushi' | 'Ramen' | 'Tempura' | 'Appetizers' | 'Desserts' | 'Beverages';
  image: string;
  imageHint: string;
};

const getImageData = (id: string) => {
  const image = PlaceHolderImages.find(img => img.id === id);
  return {
    image: image?.imageUrl || 'https://picsum.photos/seed/placeholder/400/300',
    imageHint: image?.imageHint || 'japanese food'
  };
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 's1',
    name: 'Sushi Platter Deluxe',
    description: 'A premium assortment of nigiri and rolls, featuring fresh tuna, salmon, and hamachi.',
    price: 32.00,
    category: 'Sushi',
    ...getImageData('sushi-platter-deluxe')
  },
  {
    id: 's2',
    name: 'Spicy Tuna Roll',
    description: 'Fresh tuna with spicy mayo, scallions, and cucumber.',
    price: 12.00,
    category: 'Sushi',
    ...getImageData('spicy-tuna-roll')
  },
  {
    id: 'r1',
    name: 'Tonkotsu Ramen',
    description: 'Creamy pork bone broth with chashu pork, bamboo shoots, and a soft-boiled egg.',
    price: 18.50,
    category: 'Ramen',
    ...getImageData('tonkotsu-ramen')
  },
  {
    id: 'r2',
    name: 'Spicy Miso Ramen',
    description: 'Rich miso-based broth with spicy ground pork and fermented cabbage.',
    price: 17.50,
    category: 'Ramen',
    ...getImageData('spicy-miso-ramen')
  },
  {
    id: 't1',
    name: 'Shrimp Tempura',
    description: 'Light and crispy battered jumbo shrimp served with tentsuyu dipping sauce.',
    price: 14.00,
    category: 'Tempura',
    ...getImageData('shrimp-tempura')
  },
  {
    id: 't2',
    name: 'Vegetable Tempura',
    description: 'Seasonal vegetables battered and deep-fried to perfection.',
    price: 11.00,
    category: 'Tempura',
    ...getImageData('vegetable-tempura')
  },
  {
    id: 'a1',
    name: 'Gyoza',
    description: 'Pan-seared Japanese dumplings filled with pork and vegetables.',
    price: 8.50,
    category: 'Appetizers',
    ...getImageData('gyoza')
  },
  {
    id: 'a2',
    name: 'Edamame',
    description: 'Steamed soybeans lightly salted with sea salt.',
    price: 5.00,
    category: 'Appetizers',
    ...getImageData('edamame')
  },
  {
    id: 'd1',
    name: 'Matcha Tiramisu',
    description: 'A Japanese twist on the classic Italian dessert with green tea powder.',
    price: 9.00,
    category: 'Desserts',
    ...getImageData('matcha-tiramisu')
  },
  {
    id: 'b1',
    name: 'Hot Sake',
    description: 'Premium warm Japanese rice wine.',
    price: 10.00,
    category: 'Beverages',
    ...getImageData('hot-sake')
  }
];
