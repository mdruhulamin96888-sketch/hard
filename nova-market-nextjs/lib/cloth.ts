
export type ClothProduct = {
  id: string;
  name: string;
  category: string;
  department: "cloth";
  price: number;
  oldPrice: number;
  rating: number;
  reviews: number;
  image: string;
};

export const clothProducts: ClothProduct[] = [
  // MEN'S CLOTHING
  {
    id: "cloth-1",
    name: "Men's Premium Casual Shirt",
    category: "Men's Clothing",
    department: "cloth",
    price: 35,
    oldPrice: 45,
    rating: 4.8,
    reviews: 120,
    image: "https://i.pinimg.com/736x/c8/42/6b/c8426b574413e04af6626c7f2c31de03.jpg",
  },
  {
    id: "cloth-2",
    name: "Men's Classic T-Shirt",
    category: "Men's Clothing",
    department: "cloth",
    price: 22,
    oldPrice: 30,
    rating: 4.6,
    reviews: 85,
    image: "https://i.pinimg.com/1200x/39/37/b7/3937b7a8cca92b69cc81e46ac1e6af5b.jpg",
  },
  {
    id: "cloth-3",
    name: "Men's Denim Jacket",
    category: "Men's Clothing",
    department: "cloth",
    price: 65,
    oldPrice: 80,
    rating: 4.9,
    reviews: 64,
    image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=800",
  },
  {
    id: "cloth-4",
    name: "Men's Slim Fit Jeans",
    category: "Men's Clothing",
    department: "cloth",
    price: 48,
    oldPrice: 60,
    rating: 4.7,
    reviews: 92,
    image: "https://i.pinimg.com/736x/14/f8/ef/14f8ef091c2dc62eb0c76fff979701ac.jpg",
  },

  // WOMEN'S CLOTHING
  {
    id: "cloth-5",
    name: "Women's Elegant Dress",
    category: "Women's Clothing",
    department: "cloth",
    price: 55,
    oldPrice: 70,
    rating: 4.9,
    reviews: 145,
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800",
  },
  {
    id: "cloth-6",
    name: "Women's Casual Outfit",
    category: "Women's Clothing",
    department: "cloth",
    price: 42,
    oldPrice: 55,
    rating: 4.7,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800",
  },
  {
    id: "cloth-7",
    name: "Women's Summer Top",
    category: "Women's Clothing",
    department: "cloth",
    price: 28,
    oldPrice: 38,
    rating: 4.6,
    reviews: 76,
    image: "https://i.pinimg.com/736x/fb/63/3b/fb633b249ce4c777fe16580cc55b2a2b.jpg",
  },
  {
    id: "cloth-8",
    name: "Women's Fashion Jacket",
    category: "Women's Clothing",
    department: "cloth",
    price: 72,
    oldPrice: 90,
    rating: 4.8,
    reviews: 54,
    image: "https://i.pinimg.com/736x/6d/7d/02/6d7d024b43c2907019738caa4a026300.jpg",
  },

  // CHILDREN'S CLOTHING
  {
    id: "cloth-9",
    name: "Kids Colorful T-Shirt",
    category: "Children's Clothing",
    department: "cloth",
    price: 18,
    oldPrice: 25,
    rating: 4.8,
    reviews: 62,
    image: "https://i.pinimg.com/736x/da/22/a6/da22a6cfdf3ce65900e2e6a468536244.jpg",
  },
  {
    id: "cloth-10",
    name: "Kids Casual Outfit",
    category: "Children's Clothing",
    department: "cloth",
    price: 32,
    oldPrice: 42,
    rating: 4.7,
    reviews: 48,
    image: "https://i.pinimg.com/736x/b2/d5/e9/b2d5e9436d93055eaf84b717d6cace9f.jpg",
  },
  {
    id: "cloth-11",
    name: "Kids Premium Hoodie",
    category: "Children's Clothing",
    department: "cloth",
    price: 29,
    oldPrice: 39,
    rating: 4.6,
    reviews: 35,
    image: "https://i.pinimg.com/1200x/a0/9b/ac/a09bacd4a1957a02e83f6744e7c42720.jpg",
  },

  // SHOES
  {
    id: "cloth-12",
    name: "Premium Casual Sneakers",
    category: "Shoes",
    department: "cloth",
    price: 75,
    oldPrice: 95,
    rating: 4.9,
    reviews: 112,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
  },
  {
    id: "cloth-13",
    name: "Classic Fashion Shoes",
    category: "Shoes",
    department: "cloth",
    price: 60,
    oldPrice: 78,
    rating: 4.7,
    reviews: 68,
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=800",
  },

  // BAGS
  {
    id: "cloth-14",
    name: "Flick™ | Top de rayas elegante",
    category: "Bags",
    department: "cloth",
    price: 58,
    oldPrice: 75,
    rating: 4.8,
    reviews: 87,
    image: "https://i.pinimg.com/1200x/f5/56/a4/f556a4bbe58d66f1eada6a0b91f5a312.jpg",
  },
  {
    id: "cloth-15",
    name: "Men's Stylish Shirt",
    category: "Bags",
    department: "cloth",
    price: 45,
    oldPrice: 60,
    rating: 4.6,
    reviews: 52,
    image: "https://i.pinimg.com/1200x/40/7c/9a/407c9a4c9dcabc5d4596b6350c7a49ea.jpg",
  },

  // ACCESSORIES
  {
    id: "cloth-16",
    name: "Premium Fashion Pants",
    category: "Accessories",
    department: "cloth",
    price: 25,
    oldPrice: 35,
    rating: 4.7,
    reviews: 73,
    image: "https://i.pinimg.com/736x/e8/d1/39/e8d139ea939e4ab4cc518c579638b85c.jpg",
  },
  
];
