import { Product, CategoryData } from '../types/type';

export interface PromoBanner {
  id: string;
  title: string;
  subtitle: string;
  discount: string;
  bgGradient: string[];
}


export const CATEGORY_DATA: CategoryData[] = [
  { id: 'c1', name: 'Silk Saree', image: 'https://images.unsplash.com/photo-1610116306796-6fea9f4fae38?w=300&auto=format&fit=crop' },
  { id: 'c2', name: 'Party Saree', image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=300&auto=format&fit=crop' },
  { id: 'c3', name: 'Tops', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&auto=format&fit=crop' },
  { id: 'c4', name: 'Dresses', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&auto=format&fit=crop' },
  { id: 'c5', name: 'Accessories', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=300&auto=format&fit=crop' },
];

export const PROMO_BANNERS: PromoBanner[] = [
  {
    id: 'b1',
    title: 'Festive Season Sale',
    subtitle: 'Exquisite traditional wear designs',
    discount: 'UP TO 30% OFF',
    bgGradient: ['#7c4dff', '#b39ddb'],
  },
  {
    id: 'b2',
    title: 'Summer Tops Collection',
    subtitle: 'Breathable linens and chic knits',
    discount: 'FLAT 15% OFF',
    bgGradient: ['#f57c00', '#f9a825'],
  },
  {
    id: 'b3',
    title: 'Accessories Spotlight',
    subtitle: 'Handcrafted premium jewelry',
    discount: 'EXTRA 10% OFF',
    bgGradient: ['#1a1a1a', '#5f6368'],
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Amira Linen Crop Top',
    category: 'Tops',
    price: 1299,
    rating: 4.8,
    description: 'A beautifully structured linen crop top with puffed sleeves, perfect for summer casual outings. Features a back-button closure and lightweight breathable organic linen.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['#ffffff', '#000000', '#f5f5dc'],
    isNew: true,
    isPopular: true,
  },
  {
    id: 'p2',
    name: 'Aria Silk Blouse',
    category: 'Tops',
    price: 1899,
    rating: 4.9,
    description: 'Exquisite pure raw silk blouse with a boat neckline and gold piping. Tailored to perfection, it pairs beautifully with high-waisted skirts or traditional sarees.',
    image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&auto=format&fit=crop',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['#800000', '#d4af37'],
    isPopular: true,
  },
  {
    id: 'p3',
    name: 'Zara Ribbed Knit Top',
    category: 'Tops',
    price: 999,
    rating: 4.5,
    description: 'Classic ribbed knit top with a high neckline. Stretchable, form-fitting soft cotton blend fabric that offers unmatched comfort for everyday styling.',
    image: 'https://images.unsplash.com/photo-1554412933-514a83d2f3c8?w=600&auto=format&fit=crop',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['#000000', '#808080', '#ffffff'],
    isNew: true,
  },
  {
    id: 'p4',
    name: 'Boho Floral Peplum Top',
    category: 'Tops',
    price: 1499,
    rating: 4.6,
    description: 'Flowy georgette peplum top with floral motifs. Features a delicate drawstring waist and elastic cuffs for a flattering, comfortable boho-chic fit.',
    image: 'https://images.unsplash.com/photo-1609357518652-6cf0416f0cbe?w=600&auto=format&fit=crop',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#ffb6c1', '#add8e6'],
  },
  {
    id: 'p5',
    name: 'Serena Satin Slip Dress',
    category: 'Dresses',
    price: 2499,
    rating: 4.7,
    description: 'A sleek satin slip dress with adjustable spaghetti straps and an elegant cowl neck. Features a side-slit detail that adds a sophisticated charm.',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['#000000', '#cd5c5c', '#4682b4'],
    isPopular: true,
  },
  {
    id: 'p6',
    name: 'Meera Floral Anarkali Dress',
    category: 'Dresses',
    price: 3899,
    rating: 4.9,
    description: 'A gorgeous georgette Anarkali dress featuring intricate floral prints, gold thread embroidery around the yoke, and a sweeping tiered hemline. Includes matching dupatta.',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    isNew: true,
  },
  {
    id: 'p7',
    name: 'High-Rise Denim Culottes',
    category: 'Bottoms',
    price: 1799,
    rating: 4.4,
    description: 'Comfortable high-rise wide-leg denim culottes in a washed indigo finish. Features a five-pocket design and raw hem details.',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop',
    sizes: ['26', '28', '30', '32', '34'],
  },
  {
    id: 'p8',
    name: 'Classic Cigarette Trousers',
    category: 'Bottoms',
    price: 1599,
    rating: 4.6,
    description: 'Tailored slim-fit cigarette pants with side slip pockets and a comfortable elasticated back waist. Crafted from stretchable cotton-lycra blend.',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&auto=format&fit=crop',
    sizes: ['S', 'M', 'L', 'XL'],
    isPopular: true,
  },
  {
    id: 'p9',
    name: 'Radha Embroidered Lehenga Set',
    category: 'Traditional',
    price: 7999,
    rating: 5.0,
    description: 'Stunning hand-embroidered velvet lehenga set with detailed zardozi work, paired with a matching blouse and a sheer net designer dupatta for heavy festive occasions.',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&auto=format&fit=crop',
    sizes: ['S', 'M', 'L', 'XL'],
    isNew: true,
    isPopular: true,
  },
  {
    id: 'p10',
    name: 'Mahaa Kundan Necklace Set',
    category: 'Accessories',
    price: 2999,
    rating: 4.8,
    description: 'Elegant gold-plated Kundan choker necklace with matching drop earrings. Handcrafted by local artisans using semi-precious stones, displaying premium boutique craftsmanship.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop',
    sizes: ['One Size'],
    isPopular: true,
  },
];



