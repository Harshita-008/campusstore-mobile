export type Product = {
  id: string;
  categoryId: string; // same as Category.id
  name: string;
  price: number;
  quantity: string; // pack size, not cart count
  image: string;
};

export const products: Product[] = [
  // Stationery - 1
  {
    id: 'p1',
    categoryId: '1',
    name: 'Ball Pen Set (Blue + Black)',
    price: 50,
    quantity: 'Pack of 5',
    image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400',
  },
  {
    id: 'p2',
    categoryId: '1',
    name: 'Spiral Notebook A5 Ruled',
    price: 85,
    quantity: '160 pages',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400',
  },
  {
    id: 'p3',
    categoryId: '1',
    name: 'Craft Kit with Tape and Scissors',
    price: 149,
    quantity: '1 kit',
    image: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=400',
  },
  {
    id: 'p4',
    categoryId: '1',
    name: 'Black Gel Pen',
    price: 20,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400',
  },

  // Study Gear - 2
  {
    id: 'p5',
    categoryId: '2',
    name: 'Laptop Backpack',
    price: 899,
    quantity: '20 L',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
  },
  {
    id: 'p6',
    categoryId: '2',
    name: 'Canvas Tote Bag',
    price: 249,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400',
  },
  {
    id: 'p7',
    categoryId: '2',
    name: 'Weekend Trip Backpack',
    price: 1199,
    quantity: '30 L',
    image: 'https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=400',
  },

  // Snacks - 3
  {
    id: 'p8',
    categoryId: '3',
    name: 'Choco Chip Cookies',
    price: 60,
    quantity: '150 g',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400',
  },
  {
    id: 'p9',
    categoryId: '3',
    name: 'Salted Potato Chips',
    price: 30,
    quantity: '60 g',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400',
  },
  {
    id: 'p10',
    categoryId: '3',
    name: 'Chocolate Bar Combo',
    price: 120,
    quantity: 'Pack of 4',
    image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400',
  },

  // Bottles & Mugs - 4
  {
    id: 'p11',
    categoryId: '4',
    name: 'Steel Water Bottle',
    price: 399,
    quantity: '750 ml',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
  },
  {
    id: 'p12',
    categoryId: '4',
    name: 'Packaged Drinking Water',
    price: 20,
    quantity: '1 L',
    image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400',
  },
  {
    id: 'p13',
    categoryId: '4',
    name: 'White Ceramic Mug',
    price: 149,
    quantity: '350 ml',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400',
  },
  {
    id: 'p14',
    categoryId: '4',
    name: 'Enamel Coffee Mug',
    price: 199,
    quantity: '300 ml',
    image: 'https://images.unsplash.com/photo-1572119865084-43c285814d63?w=400',
  },

  // Room Essentials - 5
  {
    id: 'p15',
    categoryId: '5',
    name: 'Reading Lamp',
    price: 649,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
  },
  {
    id: 'p16',
    categoryId: '5',
    name: 'Soft Hostel Pillow',
    price: 299,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400',
  },

  // Tech Add-ons - 6
  {
    id: 'p17',
    categoryId: '6',
    name: 'Wired Headphones',
    price: 499,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  },
  {
    id: 'p18',
    categoryId: '6',
    name: 'Compact Keyboard',
    price: 799,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
  },
];
