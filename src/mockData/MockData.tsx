import mockImg1 from "@assets/p5.png";
import mockImg2 from "@assets/p1.png";
import mockImg3 from "@assets/p3.png";
import mockImg4 from "@assets/p4.png";
import mockImg5 from "@assets/p2.png";
import type { Category, Product } from "../types/GlopalTypes";

export const mockCategories: Category[] = [
  // =========================
  // Electronics
  // =========================
  { id: "electronics", name: "Electronics", parentId: null },
  { id: "smartphones", name: "Smartphones", parentId: "electronics" },
  { id: "laptops", name: "Laptops", parentId: "electronics" },
  { id: "audio", name: "Audio & Headphones", parentId: "electronics" },

  // =========================
  // Men's Fashion
  // =========================
  { id: "mens-fashion", name: "Men's Fashion", parentId: null },
  { id: "mens-clothing", name: "Clothing", parentId: "mens-fashion" },
  { id: "mens-accessories", name: "Accessories", parentId: "mens-fashion" },
  { id: "mens-watches", name: "Watches", parentId: "mens-fashion" },

  // =========================
  // Women's Fashion
  // =========================
  { id: "womens-fashion", name: "Women's Fashion", parentId: null },
  { id: "womens-clothing", name: "Clothing", parentId: "womens-fashion" },
  { id: "womens-bags", name: "Bags", parentId: "womens-fashion" },
  { id: "womens-accessories", name: "Accessories", parentId: "womens-fashion" },

  // =========================
  // Shoes
  // =========================
  { id: "shoes", name: "Shoes", parentId: null },
  { id: "mens-shoes", name: "Men's Shoes", parentId: "shoes" },
  { id: "womens-shoes", name: "Women's Shoes", parentId: "shoes" },
  { id: "sports-shoes", name: "Sports Shoes", parentId: "shoes" },

  // =========================
  // Home & Furniture
  // =========================
  { id: "home-furniture", name: "Home & Furniture", parentId: null },
  { id: "furniture", name: "Furniture", parentId: "home-furniture" },
  { id: "home-decor", name: "Home Decor", parentId: "home-furniture" },
  { id: "kitchen", name: "Kitchen & Dining", parentId: "home-furniture" },

  // =========================
  // Beauty
  // =========================
  { id: "beauty", name: "Beauty", parentId: null },
  { id: "skincare", name: "Skincare", parentId: "beauty" },
  { id: "makeup", name: "Makeup", parentId: "beauty" },

  // =========================
  // Sports
  // =========================
  { id: "sports", name: "Sports", parentId: null },
  { id: "fitness", name: "Fitness Equipment", parentId: "sports" },
  { id: "sportswear", name: "Sportswear", parentId: "sports" },

  // =========================
  // Toys
  // =========================
  { id: "toys", name: "Toys", parentId: null },
  { id: "educational-toys", name: "Educational Toys", parentId: "toys" },
  { id: "building-toys", name: "Building Sets", parentId: "toys" },
];

export const mockProducts: Product[] = [
  // ==========================================
  // 1. Electronics - Smartphones
  // ==========================================
  {
    id: "p1",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    price: 42999,
    oldPrice: 46999,
    rating: 4.8,
    reviewsCount: 342,
    categoryId: "smartphones",
    colors: ["Titanium Black", "Titanium Gray", "Titanium Violet"],
    description:
      "Experience premium performance with the Samsung Galaxy S24 Ultra, featuring a powerful processor and an advanced camera system. Its stunning AMOLED display and built-in S Pen make it ideal for productivity, entertainment, and everyday photography.",
    inStock: false,
    isNew: false,
    isFeatured: true,
    createdAt: "2026-03-15T10:30:00.000Z",
    soldCount: 1250,
    tags: ["smartphone", "samsung", "android", "5g", "premium"],
  },

  // ==========================================
  // 2. Electronics - Laptops
  // ==========================================
  {
    id: "p2",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "MacBook Air M4 13-inch",
    brand: "Apple",
    price: 59999,
    rating: 4.9,
    reviewsCount: 218,
    categoryId: "laptops",
    colors: ["Midnight", "Silver", "Starlight"],
    description:
      "The MacBook Air with M4 chip delivers impressive performance in an incredibly thin and lightweight design. Its long battery life, high-resolution display, and powerful capabilities make it an excellent choice for students and professionals.",
    inStock: true,
    isNew: true,
    isFeatured: true,
    createdAt: "2026-10-20T09:00:00.000Z",
    soldCount: 480,
    tags: ["laptop", "apple", "macbook", "m4", "productivity"],
  },

  // ==========================================
  // 3. Electronics - Audio
  // ==========================================
  {
    id: "p3",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "WH-1000XM5 Wireless Headphones",
    brand: "Sony",
    price: 12999,
    oldPrice: 14999,
    rating: 4.7,
    reviewsCount: 567,
    categoryId: "audio",
    colors: ["Black", "Silver", "Midnight Blue"],
    description:
      "Enjoy immersive audio with Sony's industry-leading noise cancellation technology and exceptional sound quality. These wireless headphones feature comfortable ear cushions, reliable Bluetooth connectivity, and impressive battery life for everyday use.",
    inStock: true,
    isNew: false,
    isFeatured: true,
    createdAt: "2026-01-12T12:00:00.000Z",
    soldCount: 1890,
    tags: ["headphones", "sony", "wireless", "bluetooth", "noise-cancelling"],
  },

  // ==========================================
  // 4. Men's Fashion - Clothing
  // ==========================================
  {
    id: "p4",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Classic Oxford Cotton Shirt",
    brand: "Ralph Lauren",
    price: 2499,
    oldPrice: 2999,
    rating: 4.5,
    reviewsCount: 124,
    categoryId: "mens-clothing",
    colors: ["White", "Light Blue", "Navy"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "A timeless Oxford shirt crafted from premium cotton for a comfortable and polished appearance. Its versatile design works perfectly for office outfits, casual occasions, and smart everyday styling.",
    inStock: true,
    isNew: false,
    isFeatured: true,
    createdAt: "2026-05-08T14:30:00.000Z",
    soldCount: 870,
    tags: ["men", "shirt", "cotton", "casual", "formal"],
  },

  // ==========================================
  // 5. Men's Fashion - Accessories
  // ==========================================
  {
    id: "p5",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Genuine Leather Bifold Wallet",
    brand: "Tommy Hilfiger",
    price: 1799,
    rating: 4.3,
    reviewsCount: 89,
    categoryId: "mens-accessories",
    colors: ["Black", "Brown"],
    description:
      "A sophisticated bifold wallet made from genuine leather with a clean and practical design. It features multiple card slots, a dedicated cash compartment, and a slim profile that fits comfortably in your pocket.",
    inStock: true,
    isNew: false,
    isFeatured: false,
    createdAt: "2025-11-18T11:00:00.000Z",
    soldCount: 340,
    tags: ["wallet", "men", "leather", "accessories", "everyday"],
  },

  // ==========================================
  // 6. Women's Fashion - Clothing
  // ==========================================
  {
    id: "p6",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Elegant Floral Summer Dress",
    brand: "Zara",
    price: 1899,
    oldPrice: 2399,
    rating: 4.6,
    reviewsCount: 156,
    categoryId: "womens-clothing",
    colors: ["Cream", "Pink", "Black"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "A beautifully designed floral summer dress made with lightweight fabric for all-day comfort. Its flattering silhouette and delicate pattern make it suitable for casual outings, vacations, and special daytime occasions.",
    inStock: true,
    isNew: true,
    isFeatured: true,
    createdAt: "2026-10-28T13:00:00.000Z",
    soldCount: 290,
    tags: ["women", "dress", "summer", "floral", "fashion"],
  },

  // ==========================================
  // 7. Women's Fashion - Bags
  // ==========================================
  {
    id: "p7",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Classic Quilted Shoulder Bag",
    brand: "Charles & Keith",
    price: 3299,
    rating: 4.4,
    reviewsCount: 203,
    categoryId: "womens-bags",
    colors: ["Black", "Beige", "Burgundy"],
    description:
      "An elegant quilted shoulder bag that combines modern styling with everyday practicality. Its spacious interior provides room for your essentials, while the adjustable strap offers comfortable carrying options.",
    inStock: true,
    isNew: false,
    isFeatured: true,
    createdAt: "2026-02-10T15:00:00.000Z",
    soldCount: 620,
    tags: ["women", "bag", "shoulder-bag", "fashion", "accessories"],
  },

  // ==========================================
  // 8. Shoes - Sports Shoes
  // ==========================================
  {
    id: "p8",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Air Max 270 Running Sneakers",
    brand: "Nike",
    price: 4999,
    oldPrice: 5599,
    rating: 4.8,
    reviewsCount: 431,
    categoryId: "sports-shoes",
    colors: ["Black", "White", "Grey"],
    sizes: ["40", "41", "42", "43", "44", "45"],
    description:
      "Designed for everyday comfort, these sneakers feature responsive cushioning and a breathable upper for a comfortable fit. Their sporty silhouette and versatile design make them suitable for casual outfits and daily activities.",
    inStock: true,
    isNew: false,
    isFeatured: true,
    createdAt: "2026-04-05T08:30:00.000Z",
    soldCount: 2150,
    tags: ["nike", "sneakers", "running", "sports", "men"],
  },

  // ==========================================
  // 9. Shoes - Women's Shoes
  // ==========================================
  {
    id: "p9",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Women's Classic Leather Ballet Flats",
    brand: "Aldo",
    price: 2199,
    rating: 4.2,
    reviewsCount: 76,
    categoryId: "womens-shoes",
    colors: ["Black", "Nude", "Brown"],
    sizes: ["36", "37", "38", "39", "40", "41"],
    description:
      "These classic ballet flats offer a refined look with a soft leather upper and a comfortable flexible sole. Their minimal design makes them easy to pair with dresses, jeans, and everyday office outfits.",
    inStock: false,
    isNew: false,
    isFeatured: false,
    createdAt: "2025-09-22T10:00:00.000Z",
    soldCount: 510,
    tags: ["women", "flats", "shoes", "leather", "casual"],
  },

  // ==========================================
  // 10. Home & Furniture - Furniture
  // ==========================================
  {
    id: "p10",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Modern Scandinavian Accent Chair",
    brand: "IKEA",
    price: 8499,
    oldPrice: 9999,
    rating: 4.6,
    reviewsCount: 94,
    categoryId: "furniture",
    colors: ["Grey", "Beige", "Dark Green"],
    description:
      "Bring contemporary Scandinavian style into your home with this comfortable accent chair. Its supportive cushioning, durable construction, and clean lines make it a great addition to living rooms and reading corners.",
    inStock: true,
    isNew: false,
    isFeatured: true,
    createdAt: "2026-06-14T12:30:00.000Z",
    soldCount: 175,
    tags: ["furniture", "chair", "living-room", "modern", "home"],
  },

  // ==========================================
  // 11. Home & Furniture - Home Decor
  // ==========================================
  {
    id: "p11",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Ceramic Minimalist Table Vase",
    brand: "H&M Home",
    price: 899,
    rating: 4.1,
    reviewsCount: 42,
    categoryId: "home-decor",
    colors: ["White", "Sand", "Terracotta"],
    description:
      "A minimalist ceramic vase designed to add a subtle decorative touch to any interior. Its elegant shape looks beautiful on coffee tables, shelves, and dining tables, with or without flowers.",
    inStock: true,
    isNew: true,
    isFeatured: false,
    createdAt: "2026-11-02T09:30:00.000Z",
    soldCount: 65,
    tags: ["home", "decor", "vase", "ceramic", "minimalist"],
  },

  // ==========================================
  // 12. Home & Furniture - Kitchen
  // ==========================================
  {
    id: "p12",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Stainless Steel Cookware Set",
    brand: "Tefal",
    price: 6799,
    oldPrice: 7499,
    rating: 4.7,
    reviewsCount: 312,
    categoryId: "kitchen",
    description:
      "Upgrade your kitchen with this durable stainless steel cookware set designed for everyday cooking. Its practical construction provides even heat distribution and reliable performance across a variety of recipes.",
    inStock: true,
    isNew: false,
    isFeatured: true,
    createdAt: "2026-01-25T11:00:00.000Z",
    soldCount: 940,
    tags: ["kitchen", "cookware", "tefal", "stainless-steel", "cooking"],
  },

  // ==========================================
  // 13. Beauty - Skincare
  // ==========================================
  {
    id: "p13",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Hyaluronic Acid Hydrating Serum",
    brand: "The Ordinary",
    price: 1299,
    oldPrice: 1499,
    rating: 4.8,
    reviewsCount: 684,
    categoryId: "skincare",
    description:
      "This lightweight hydrating serum combines hyaluronic acid with vitamin B5 to help maintain skin hydration. Its water-based formula absorbs easily and can be incorporated into both morning and evening skincare routines.",
    inStock: true,
    isNew: false,
    isFeatured: true,
    createdAt: "2026-03-02T14:00:00.000Z",
    soldCount: 3240,
    tags: ["beauty", "skincare", "serum", "hydration", "hyaluronic-acid"],
  },

  // ==========================================
  // 14. Beauty - Makeup
  // ==========================================
  {
    id: "p14",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Soft Matte Longwear Foundation",
    brand: "Maybelline",
    price: 1099,
    rating: 4.3,
    reviewsCount: 267,
    categoryId: "makeup",
    colors: ["Ivory", "Natural Beige", "Classic Ivory", "Warm Nude"],
    description:
      "Achieve a smooth matte finish with this longwear foundation designed to provide comfortable coverage throughout the day. Its lightweight texture blends easily into the skin and offers a natural-looking appearance.",
    inStock: true,
    isNew: false,
    isFeatured: false,
    createdAt: "2025-12-12T10:00:00.000Z",
    soldCount: 1420,
    tags: ["beauty", "makeup", "foundation", "matte", "maybelline"],
  },

  // ==========================================
  // 15. Sports - Fitness Equipment
  // ==========================================
  {
    id: "p15",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Adjustable Dumbbell Set 20kg",
    brand: "Decathlon",
    price: 3499,
    rating: 4.5,
    reviewsCount: 118,
    categoryId: "fitness",
    description:
      "A versatile adjustable dumbbell set that allows you to perform a wide range of strength exercises at home. Its compact design saves storage space while providing flexible weight options for different fitness levels.",
    inStock: true,
    isNew: true,
    isFeatured: false,
    createdAt: "2026-10-15T08:00:00.000Z",
    soldCount: 230,
    tags: ["fitness", "dumbbells", "workout", "gym", "strength-training"],
  },

  // ==========================================
  // 16. Sports - Sportswear
  // ==========================================
  {
    id: "p16",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Men's Dri-FIT Training T-Shirt",
    brand: "Nike",
    price: 1399,
    oldPrice: 1699,
    rating: 4.6,
    reviewsCount: 193,
    categoryId: "sportswear",
    colors: ["Black", "White", "Navy", "Red"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Designed for demanding workouts, this lightweight training shirt features moisture-wicking fabric to help keep you comfortable. Its athletic fit allows natural movement during running, gym sessions, and everyday training.",
    inStock: true,
    isNew: false,
    isFeatured: true,
    createdAt: "2026-07-19T13:30:00.000Z",
    soldCount: 760,
    tags: ["sportswear", "nike", "training", "men", "gym"],
  },

  // ==========================================
  // 17. Toys - Educational Toys
  // ==========================================
  {
    id: "p17",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "STEM Interactive Science Kit",
    brand: "National Geographic",
    price: 1899,
    rating: 4.7,
    reviewsCount: 85,
    categoryId: "educational-toys",
    description:
      "Encourage curiosity and hands-on learning with this interactive science kit designed for young explorers. It includes engaging activities that introduce basic scientific concepts through experiments and practical discovery.",
    inStock: true,
    isNew: true,
    isFeatured: true,
    createdAt: "2026-11-05T10:00:00.000Z",
    soldCount: 145,
    tags: ["toys", "educational", "stem", "science", "kids"],
  },

  // ==========================================
  // 18. Toys - Building Sets
  // ==========================================
  {
    id: "p18",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "LEGO City Police Station",
    brand: "LEGO",
    price: 4599,
    oldPrice: 4999,
    rating: 4.9,
    reviewsCount: 529,
    categoryId: "building-toys",
    description:
      "Build an exciting city police station with this detailed LEGO construction set. Featuring multiple characters, vehicles, and interactive elements, it provides hours of creative building and imaginative play.",
    inStock: false,
    isNew: false,
    isFeatured: true,
    createdAt: "2026-02-22T12:00:00.000Z",
    soldCount: 1980,
    tags: ["lego", "toys", "building", "kids", "creative-play"],
  },

  // ==========================================
  // 19. Men's Fashion - Watches
  // ==========================================
  {
    id: "p19",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "G-Shock Digital Sports Watch",
    brand: "Casio",
    price: 3899,
    rating: 4.6,
    reviewsCount: 347,
    categoryId: "mens-watches",
    colors: ["Black", "Black and Red"],
    description:
      "Built for durability and everyday reliability, this G-Shock digital watch features a shock-resistant construction and practical timekeeping functions. Its sporty design and water-resistant build make it suitable for active lifestyles and daily wear.",
    inStock: true,
    isNew: false,
    isFeatured: false,
    createdAt: "2025-08-14T09:00:00.000Z",
    soldCount: 1120,
    tags: ["watch", "casio", "g-shock", "men", "digital", "sports"],
  },

  // ==========================================
  // 20. Shoes - Men's Shoes
  // ==========================================
  {
    id: "p20",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Classic Leather Oxford Shoes",
    brand: "Clarks",
    price: 4299,
    oldPrice: 4799,
    rating: 4.4,
    reviewsCount: 138,
    categoryId: "mens-shoes",
    colors: ["Black", "Dark Brown"],
    sizes: ["40", "41", "42", "43", "44", "45"],
    description:
      "These classic Oxford shoes combine timeless formal styling with carefully crafted leather construction. Their comfortable lining and durable sole make them an excellent choice for business meetings, formal events, and professional everyday wear.",
    inStock: true,
    isNew: false,
    isFeatured: false,
    createdAt: "2026-04-28T11:30:00.000Z",
    soldCount: 395,
    tags: ["men", "shoes", "oxford", "leather", "formal", "clarks"],
  },

  // ==========================================
  // 21. Electronics - Smartphones
  // ==========================================
  {
    id: "p21",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "iPhone 16 Pro Max",
    brand: "Apple",
    price: 52999,
    oldPrice: 55999,
    rating: 4.9,
    reviewsCount: 412,
    categoryId: "smartphones",
    colors: ["Desert Titanium", "Natural Titanium", "Black Titanium"],
    description:
      "The iPhone 16 Pro Max combines advanced camera capabilities with the powerful A18 Pro chip. Its large Super Retina XDR display delivers an immersive experience for photography, gaming, and everyday productivity.",
    inStock: true,
    isNew: false,
    isFeatured: true,
    createdAt: "2026-02-18T10:00:00.000Z",
    soldCount: 1680,
    tags: ["smartphone", "apple", "iphone", "ios", "premium"],
  },

  // ==========================================
  // 22. Electronics - Laptops
  // ==========================================
  {
    id: "p22",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "ROG Zephyrus G16 Gaming Laptop",
    brand: "ASUS",
    price: 74999,
    rating: 4.8,
    reviewsCount: 176,
    categoryId: "laptops",
    colors: ["Eclipse Gray", "Platinum White"],
    description:
      "The ASUS ROG Zephyrus G16 is designed for gamers and creators who need powerful performance in a portable design. Its high-refresh-rate display and dedicated graphics deliver smooth gaming and demanding creative workloads.",
    inStock: true,
    isNew: true,
    isFeatured: true,
    createdAt: "2026-10-12T12:00:00.000Z",
    soldCount: 315,
    tags: ["laptop", "gaming", "asus", "rog", "performance"],
  },

  // ==========================================
  // 23. Electronics - Audio
  // ==========================================
  {
    id: "p23",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "AirPods Pro 2nd Generation",
    brand: "Apple",
    price: 10999,
    oldPrice: 11999,
    rating: 4.7,
    reviewsCount: 583,
    categoryId: "audio",
    colors: ["White"],
    description:
      "AirPods Pro offer immersive sound with active noise cancellation and personalized spatial audio. Their comfortable in-ear design and seamless Apple device integration make them suitable for music, calls, and everyday listening.",
    inStock: true,
    isNew: false,
    isFeatured: true,
    createdAt: "2025-12-20T11:00:00.000Z",
    soldCount: 2430,
    tags: ["airpods", "apple", "wireless", "earbuds", "audio"],
  },

  // ==========================================
  // 24. Men's Fashion - Clothing
  // ==========================================
  {
    id: "p24",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Men's Slim Fit Denim Jeans",
    brand: "Levi's",
    price: 2199,
    rating: 4.5,
    reviewsCount: 231,
    categoryId: "mens-clothing",
    colors: ["Dark Blue", "Black", "Light Blue"],
    sizes: ["30", "32", "34", "36", "38"],
    description:
      "These slim-fit denim jeans combine classic Levi's styling with comfortable everyday construction. Their versatile cut works well with casual shirts, T-shirts, and sneakers.",
    inStock: true,
    isNew: false,
    isFeatured: false,
    createdAt: "2025-10-15T09:00:00.000Z",
    soldCount: 980,
    tags: ["men", "jeans", "denim", "casual", "levis"],
  },

  // ==========================================
  // 25. Men's Fashion - Accessories
  // ==========================================
  {
    id: "p25",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Reversible Leather Belt",
    brand: "Calvin Klein",
    price: 1599,
    oldPrice: 1899,
    rating: 4.2,
    reviewsCount: 64,
    categoryId: "mens-accessories",
    colors: ["Black", "Brown"],
    sizes: ["S", "M", "L", "XL"],
    description:
      "A versatile reversible belt featuring a refined buckle and premium leather construction. Its two-sided design provides both black and brown styling options for formal and smart casual outfits.",
    inStock: false,
    isNew: false,
    isFeatured: false,
    createdAt: "2025-07-11T14:00:00.000Z",
    soldCount: 285,
    tags: ["men", "belt", "leather", "accessories", "formal"],
  },

  // ==========================================
  // 26. Men's Fashion - Watches
  // ==========================================
  {
    id: "p26",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Edifice Stainless Steel Chronograph",
    brand: "Casio",
    price: 6299,
    oldPrice: 6999,
    rating: 4.7,
    reviewsCount: 192,
    categoryId: "mens-watches",
    colors: ["Silver", "Black", "Blue"],
    description:
      "This Casio Edifice chronograph combines precise timekeeping with a sophisticated stainless steel design. Its detailed dial and durable construction make it suitable for business occasions and everyday wear.",
    inStock: true,
    isNew: false,
    isFeatured: true,
    createdAt: "2026-05-17T10:00:00.000Z",
    soldCount: 570,
    tags: ["watch", "casio", "edifice", "chronograph", "men"],
  },

  // ==========================================
  // 27. Women's Fashion - Clothing
  // ==========================================
  {
    id: "p27",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Women's Oversized Blazer",
    brand: "Mango",
    price: 2899,
    oldPrice: 3299,
    rating: 4.4,
    reviewsCount: 117,
    categoryId: "womens-clothing",
    colors: ["Black", "Beige", "Grey"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "A contemporary oversized blazer designed to bring effortless elegance to everyday outfits. Its tailored details and relaxed silhouette make it suitable for office wear and smart casual occasions.",
    inStock: true,
    isNew: true,
    isFeatured: false,
    createdAt: "2026-10-25T13:00:00.000Z",
    soldCount: 185,
    tags: ["women", "blazer", "formal", "fashion", "mango"],
  },

  // ==========================================
  // 28. Women's Fashion - Bags
  // ==========================================
  {
    id: "p28",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Leather Crossbody Bag",
    brand: "Michael Kors",
    price: 7999,
    rating: 4.8,
    reviewsCount: 208,
    categoryId: "womens-bags",
    colors: ["Brown", "Black", "Vanilla"],
    description:
      "A stylish crossbody bag crafted with a refined leather finish and elegant hardware details. Its compact interior provides practical storage for everyday essentials while maintaining a sophisticated appearance.",
    inStock: true,
    isNew: false,
    isFeatured: true,
    createdAt: "2026-03-21T11:00:00.000Z",
    soldCount: 690,
    tags: ["women", "bag", "crossbody", "leather", "luxury"],
  },

  // ==========================================
  // 29. Women's Fashion - Accessories
  // ==========================================
  {
    id: "p29",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Minimalist Gold Plated Necklace",
    brand: "Swarovski",
    price: 2799,
    rating: 4.6,
    reviewsCount: 91,
    categoryId: "womens-accessories",
    colors: ["Gold", "Rose Gold", "Silver"],
    description:
      "A delicate necklace featuring an elegant minimalist design and a polished metallic finish. Its versatile appearance makes it suitable for everyday styling and special occasions.",
    inStock: true,
    isNew: true,
    isFeatured: false,
    createdAt: "2026-11-01T10:00:00.000Z",
    soldCount: 110,
    tags: ["women", "jewelry", "necklace", "gold", "accessories"],
  },

  // ==========================================
  // 30. Shoes - Men's Shoes
  // ==========================================
  {
    id: "p30",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Air Force 1 Low Sneakers",
    brand: "Nike",
    price: 5299,
    oldPrice: 5799,
    rating: 4.8,
    reviewsCount: 721,
    categoryId: "mens-shoes",
    colors: ["White", "Black", "White and Grey"],
    sizes: ["40", "41", "42", "43", "44", "45"],
    description:
      "The Nike Air Force 1 Low delivers a timeless sneaker silhouette with comfortable cushioning and durable construction. Its versatile design makes it a popular choice for casual outfits and everyday use.",
    inStock: true,
    isNew: false,
    isFeatured: true,
    createdAt: "2026-01-30T09:00:00.000Z",
    soldCount: 2860,
    tags: ["nike", "sneakers", "men", "casual", "air-force"],
  },

  // ==========================================
  // 31. Shoes - Women's Shoes
  // ==========================================
  {
    id: "p31",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Women's Classic High Heel Pumps",
    brand: "Steve Madden",
    price: 3599,
    rating: 4.3,
    reviewsCount: 143,
    categoryId: "womens-shoes",
    colors: ["Black", "Nude", "Red"],
    sizes: ["36", "37", "38", "39", "40"],
    description:
      "These elegant high heel pumps feature a classic pointed toe and a refined silhouette. Their versatile design makes them a stylish option for formal events, office outfits, and evening occasions.",
    inStock: true,
    isNew: false,
    isFeatured: false,
    createdAt: "2025-11-20T12:00:00.000Z",
    soldCount: 425,
    tags: ["women", "heels", "pumps", "formal", "fashion"],
  },

  // ==========================================
  // 32. Shoes - Sports Shoes
  // ==========================================
  {
    id: "p32",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Ultraboost 5 Running Shoes",
    brand: "Adidas",
    price: 6499,
    oldPrice: 7299,
    rating: 4.7,
    reviewsCount: 289,
    categoryId: "sports-shoes",
    colors: ["Black", "White", "Grey"],
    sizes: ["40", "41", "42", "43", "44", "45"],
    description:
      "Adidas Ultraboost running shoes feature responsive cushioning designed to provide comfort during long runs and daily activities. Their breathable upper and supportive construction offer a comfortable fit for active lifestyles.",
    inStock: true,
    isNew: true,
    isFeatured: true,
    createdAt: "2026-10-08T08:30:00.000Z",
    soldCount: 410,
    tags: ["adidas", "running", "sports", "ultraboost", "sneakers"],
  },

  // ==========================================
  // 33. Home & Furniture - Furniture
  // ==========================================
  {
    id: "p33",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Modern Two-Seater Fabric Sofa",
    brand: "IKEA",
    price: 18999,
    rating: 4.5,
    reviewsCount: 83,
    categoryId: "furniture",
    colors: ["Beige", "Grey", "Dark Blue"],
    description:
      "A contemporary two-seater sofa designed to provide comfortable seating without taking up too much space. Its durable fabric upholstery and supportive cushions make it suitable for apartments and modern living rooms.",
    inStock: false,
    isNew: false,
    isFeatured: true,
    createdAt: "2026-04-12T14:00:00.000Z",
    soldCount: 92,
    tags: ["sofa", "furniture", "living-room", "home", "modern"],
  },

  // ==========================================
  // 34. Home & Furniture - Home Decor
  // ==========================================
  {
    id: "p34",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Modern LED Table Lamp",
    brand: "Philips",
    price: 1499,
    oldPrice: 1799,
    rating: 4.4,
    reviewsCount: 156,
    categoryId: "home-decor",
    colors: ["White", "Black"],
    description:
      "A modern LED table lamp designed to provide comfortable lighting for bedrooms, offices, and reading spaces. Its minimalist design blends easily with different interior styles while offering practical everyday illumination.",
    inStock: true,
    isNew: false,
    isFeatured: false,
    createdAt: "2025-09-18T10:00:00.000Z",
    soldCount: 530,
    tags: ["lamp", "lighting", "home", "decor", "philips"],
  },

  // ==========================================
  // 35. Home & Furniture - Kitchen
  // ==========================================
  {
    id: "p35",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Digital Air Fryer 6L",
    brand: "Philips",
    price: 5999,
    oldPrice: 6799,
    rating: 4.8,
    reviewsCount: 395,
    categoryId: "kitchen",
    description:
      "Prepare a variety of meals with this digital air fryer featuring a spacious cooking capacity and easy-to-use controls. Its rapid air circulation technology helps cook food with less added oil while maintaining a crispy texture.",
    inStock: true,
    isNew: false,
    isFeatured: true,
    createdAt: "2026-02-05T12:00:00.000Z",
    soldCount: 1320,
    tags: ["kitchen", "air-fryer", "philips", "cooking", "appliance"],
  },

  // ==========================================
  // 36. Beauty - Skincare
  // ==========================================
  {
    id: "p36",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "CeraVe Moisturizing Cream",
    brand: "CeraVe",
    price: 899,
    rating: 4.9,
    reviewsCount: 846,
    categoryId: "skincare",
    description:
      "This moisturizing cream contains essential ceramides and hyaluronic acid to help support the skin's natural protective barrier. Its rich yet non-greasy formula provides lasting hydration for dry skin on the face and body.",
    inStock: true,
    isNew: false,
    isFeatured: true,
    createdAt: "2026-01-08T09:00:00.000Z",
    soldCount: 4120,
    tags: ["cerave", "skincare", "moisturizer", "hydration", "ceramides"],
  },

  // ==========================================
  // 37. Beauty - Makeup
  // ==========================================
  {
    id: "p37",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Lash Sensational Mascara",
    brand: "Maybelline",
    price: 749,
    oldPrice: 899,
    rating: 4.5,
    reviewsCount: 372,
    categoryId: "makeup",
    colors: ["Black", "Very Black"],
    description:
      "This mascara is designed to separate and define individual lashes while adding visible volume. Its curved brush helps reach smaller lashes for a fuller and more defined eye look.",
    inStock: true,
    isNew: false,
    isFeatured: false,
    createdAt: "2025-08-25T11:00:00.000Z",
    soldCount: 1760,
    tags: ["makeup", "mascara", "maybelline", "beauty", "eyes"],
  },

  // ==========================================
  // 38. Sports - Fitness Equipment
  // ==========================================
  {
    id: "p38",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Adjustable Yoga Mat",
    brand: "Decathlon",
    price: 1199,
    rating: 4.2,
    reviewsCount: 73,
    categoryId: "fitness",
    colors: ["Purple", "Blue", "Black"],
    description:
      "A comfortable exercise mat designed for yoga, stretching, and floor workouts. Its practical surface provides cushioning and grip to support a variety of fitness activities at home or in the gym.",
    inStock: true,
    isNew: true,
    isFeatured: false,
    createdAt: "2026-10-30T08:00:00.000Z",
    soldCount: 195,
    tags: ["fitness", "yoga", "exercise", "mat", "workout"],
  },

  // ==========================================
  // 39. Sports - Sportswear
  // ==========================================
  {
    id: "p39",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Women's High-Waisted Training Leggings",
    brand: "Adidas",
    price: 2299,
    oldPrice: 2699,
    rating: 4.6,
    reviewsCount: 184,
    categoryId: "sportswear",
    colors: ["Black", "Navy", "Olive"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "These high-waisted training leggings are designed to provide flexibility and comfort during exercise. Their stretchy fabric and supportive waistband make them suitable for gym workouts, yoga, and running.",
    inStock: true,
    isNew: false,
    isFeatured: true,
    createdAt: "2026-06-22T13:00:00.000Z",
    soldCount: 680,
    tags: ["women", "leggings", "adidas", "sportswear", "fitness"],
  },

  // ==========================================
  // 40. Toys - Educational Toys
  // ==========================================
  {
    id: "p40",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Wooden Montessori Alphabet Puzzle",
    brand: "Melissa & Doug",
    price: 1099,
    rating: 4.7,
    reviewsCount: 68,
    categoryId: "educational-toys",
    colors: ["Multicolor"],
    description:
      "This wooden alphabet puzzle helps young children become familiar with letters through hands-on play. Its colorful pieces encourage letter recognition, fine motor skills, and early learning activities.",
    inStock: true,
    isNew: false,
    isFeatured: false,
    createdAt: "2026-05-10T10:00:00.000Z",
    soldCount: 320,
    tags: ["toys", "educational", "montessori", "alphabet", "kids"],
  },

  // ==========================================
  // 41. Toys - Building Sets
  // ==========================================
  {
    id: "p41",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "LEGO Technic McLaren Formula 1 Car",
    brand: "LEGO",
    price: 8999,
    oldPrice: 9999,
    rating: 4.9,
    reviewsCount: 264,
    categoryId: "building-toys",
    description:
      "Build a detailed Formula 1 racing car with this LEGO Technic construction set. Its realistic mechanical details and carefully designed components provide an engaging building experience for older children and adult collectors.",
    inStock: true,
    isNew: true,
    isFeatured: true,
    createdAt: "2026-10-18T12:00:00.000Z",
    soldCount: 380,
    tags: ["lego", "technic", "building", "formula-1", "collectibles"],
  },

  // ==========================================
  // 42. Electronics - Smartphones
  // ==========================================
  {
    id: "p42",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Redmi Note 14 Pro",
    brand: "Xiaomi",
    price: 13999,
    oldPrice: 15499,
    rating: 4.5,
    reviewsCount: 327,
    categoryId: "smartphones",
    colors: ["Midnight Black", "Aurora Purple", "Ocean Blue"],
    description:
      "The Redmi Note 14 Pro offers a high-resolution display, capable camera system, and reliable performance for everyday tasks. Its combination of features and battery life makes it a practical smartphone for entertainment and communication.",
    inStock: true,
    isNew: false,
    isFeatured: false,
    createdAt: "2026-04-16T10:00:00.000Z",
    soldCount: 1120,
    tags: ["xiaomi", "redmi", "smartphone", "android", "5g"],
  },

  // ==========================================
  // 43. Electronics - Audio
  // ==========================================
  {
    id: "p43",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "JBL Flip 6 Portable Bluetooth Speaker",
    brand: "JBL",
    price: 4999,
    rating: 4.7,
    reviewsCount: 296,
    categoryId: "audio",
    colors: ["Black", "Blue", "Red", "Grey"],
    description:
      "The JBL Flip 6 delivers powerful portable sound with a compact design suitable for indoor and outdoor use. Its waterproof construction and wireless connectivity make it a convenient companion for trips and everyday entertainment.",
    inStock: false,
    isNew: false,
    isFeatured: true,
    createdAt: "2025-12-05T09:00:00.000Z",
    soldCount: 1380,
    tags: ["jbl", "speaker", "bluetooth", "portable", "audio"],
  },

  // ==========================================
  // 44. Men's Fashion - Clothing
  // ==========================================
  {
    id: "p44",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Men's Lightweight Puffer Jacket",
    brand: "The North Face",
    price: 5799,
    rating: 4.6,
    reviewsCount: 108,
    categoryId: "mens-clothing",
    colors: ["Black", "Navy", "Olive"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "A lightweight insulated jacket designed to provide warmth without unnecessary bulk. Its practical construction and versatile styling make it suitable for cool weather, travel, and everyday outdoor activities.",
    inStock: true,
    isNew: true,
    isFeatured: true,
    createdAt: "2026-11-08T10:00:00.000Z",
    soldCount: 135,
    tags: ["men", "jacket", "winter", "outdoor", "fashion"],
  },

  // ==========================================
  // 45. Women's Fashion - Clothing
  // ==========================================
  {
    id: "p45",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Women's Wide-Leg Tailored Trousers",
    brand: "H&M",
    price: 1699,
    oldPrice: 1999,
    rating: 4.3,
    reviewsCount: 96,
    categoryId: "womens-clothing",
    colors: ["Black", "Beige", "Charcoal"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "These tailored wide-leg trousers offer a modern silhouette with a comfortable fit for everyday styling. Their clean design makes them easy to combine with blouses, shirts, and casual tops.",
    inStock: true,
    isNew: false,
    isFeatured: false,
    createdAt: "2026-07-14T12:00:00.000Z",
    soldCount: 445,
    tags: ["women", "trousers", "wide-leg", "fashion", "casual"],
  },

  // ==========================================
  // 46. Shoes - Sports Shoes
  // ==========================================
  {
    id: "p46",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Gel-Kayano 31 Running Shoes",
    brand: "ASICS",
    price: 7299,
    oldPrice: 7999,
    rating: 4.8,
    reviewsCount: 213,
    categoryId: "sports-shoes",
    colors: ["Black", "White", "Blue"],
    sizes: ["40", "41", "42", "43", "44", "45"],
    description:
      "The ASICS Gel-Kayano 31 is designed for runners who need stability and cushioning during long-distance training. Its supportive construction and comfortable fit help provide a smooth running experience.",
    inStock: true,
    isNew: false,
    isFeatured: true,
    createdAt: "2026-05-28T08:00:00.000Z",
    soldCount: 525,
    tags: ["asics", "running", "sports", "stability", "sneakers"],
  },

  // ==========================================
  // 47. Home & Furniture - Kitchen
  // ==========================================
  {
    id: "p47",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Digital Espresso Coffee Machine",
    brand: "De'Longhi",
    price: 12999,
    rating: 4.7,
    reviewsCount: 147,
    categoryId: "kitchen",
    description:
      "Prepare espresso and other coffee drinks at home with this practical coffee machine from De'Longhi. Its user-friendly controls and integrated brewing features make it suitable for everyday coffee preparation.",
    inStock: true,
    isNew: false,
    isFeatured: true,
    createdAt: "2026-03-09T11:00:00.000Z",
    soldCount: 265,
    tags: ["coffee", "espresso", "delonghi", "kitchen", "appliance"],
  },

  // ==========================================
  // 48. Beauty - Skincare
  // ==========================================
  {
    id: "p48",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Anthelios Invisible Fluid SPF50+",
    brand: "La Roche-Posay",
    price: 1699,
    oldPrice: 1899,
    rating: 4.8,
    reviewsCount: 529,
    categoryId: "skincare",
    description:
      "This lightweight facial sunscreen provides broad-spectrum SPF50+ protection with an invisible fluid texture. Its comfortable formula is designed for daily use and works well as part of a regular skincare routine.",
    inStock: true,
    isNew: true,
    isFeatured: false,
    createdAt: "2026-09-28T09:00:00.000Z",
    soldCount: 1860,
    tags: ["skincare", "sunscreen", "spf50", "larocheposay", "protection"],
  },

  // ==========================================
  // 49. Sports - Fitness Equipment
  // ==========================================
  {
    id: "p49",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Smart Fitness Activity Tracker",
    brand: "Xiaomi",
    price: 2499,
    oldPrice: 2899,
    rating: 4.4,
    reviewsCount: 318,
    categoryId: "fitness",
    colors: ["Black", "Silver", "Pink"],
    description:
      "Track daily activity, workouts, and sleep patterns with this lightweight fitness tracker. Its digital display and smartphone connectivity provide convenient access to useful activity information throughout the day.",
    inStock: true,
    isNew: false,
    isFeatured: false,
    createdAt: "2026-06-03T10:00:00.000Z",
    soldCount: 970,
    tags: ["fitness", "tracker", "xiaomi", "smart", "wearable"],
  },

  // ==========================================
  // 50. Toys - Educational Toys
  // ==========================================
  {
    id: "p50",
    images: [mockImg1, mockImg2, mockImg3, mockImg4, mockImg5],
    name: "Kids Interactive Learning Tablet",
    brand: "VTech",
    price: 2799,
    rating: 4.2,
    reviewsCount: 57,
    categoryId: "educational-toys",
    description:
      "An interactive learning tablet designed to introduce children to letters, numbers, and basic educational activities. Its engaging exercises and child-friendly interface encourage independent learning through play.",
    inStock: false,
    isNew: true,
    isFeatured: false,
    createdAt: "2026-11-10T10:00:00.000Z",
    soldCount: 88,
    tags: ["toys", "educational", "tablet", "learning", "kids"],
  },
];
