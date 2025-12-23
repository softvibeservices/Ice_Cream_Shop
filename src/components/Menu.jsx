//src\components\Menu.jsx

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QuickViewModal from './QuickViewModal';

const Menu = () => {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('Premium Ice Creams');
  const [error, setError] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const [itemsToShow, setItemsToShow] = useState(8);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const categories = [
    { name: 'Premium Ice Creams', emoji: '🍦', gradient: 'from-blue-400 to-cyan-500' },
    { name: 'Shreekhand Varieties', emoji: '🥛', gradient: 'from-purple-400 to-pink-500' },
    { name: 'Kulfi Collection', emoji: '🍡', gradient: 'from-orange-400 to-yellow-500' },
    { name: 'Frozen Desserts', emoji: '🍧', gradient: 'from-green-400 to-teal-500' },
    { name: 'Seasonal Specials', emoji: '🌟', gradient: 'from-indigo-400 to-purple-500' },
    { name: 'Bulk Packs', emoji: '📦', gradient: 'from-red-400 to-pink-500' }
  ];

  // Ice cream products data
  const icereamProducts = {
    'Premium Ice Creams': [
      {
        id: 1,
        name: 'Vanilla Crunch Supreme',
        image: 'https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=400',
        price: '₹180',
        originalPrice: '₹220',
        rating: '4.8',
        description: 'Rich vanilla ice cream with crunchy cookie pieces and caramel swirls',
        tags: ['Premium', 'Best Seller', 'Family Pack'],
        size: '1L',
        flavors: ['Vanilla', 'Caramel'],
        ingredients: ['Fresh Milk', 'Vanilla Extract', 'Cookie Crumbs', 'Caramel'],
        nutritionPer100g: { calories: 207, protein: '3.5g', fat: '11g', carbs: '24g' }
      },
      {
        id: 2,
        name: 'Chocolate Fudge Delight',
        image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400',
        price: '₹195',
        originalPrice: '₹240',
        rating: '4.9',
        description: 'Decadent chocolate ice cream with rich fudge chunks and brownie pieces',
        tags: ['Premium', 'Chocolate Lover', 'Rich'],
        size: '1L',
        flavors: ['Dark Chocolate', 'Milk Chocolate'],
        ingredients: ['Cocoa', 'Fresh Cream', 'Fudge Chunks', 'Brownie Pieces'],
        nutritionPer100g: { calories: 245, protein: '4.2g', fat: '14g', carbs: '28g' }
      },
      {
        id: 3,
        name: 'Strawberry Cheesecake',
        image: 'https://images.unsplash.com/photo-1488900128323-21503983a07e?w=400',
        price: '₹210',
        originalPrice: '₹260',
        rating: '4.7',
        description: 'Creamy strawberry ice cream with real cheesecake chunks and graham cracker bits',
        tags: ['Premium', 'Fruity', 'Creamy'],
        size: '1L',
        flavors: ['Strawberry', 'Cheesecake'],
        ingredients: ['Fresh Strawberries', 'Cream Cheese', 'Graham Crackers', 'Vanilla'],
        nutritionPer100g: { calories: 198, protein: '3.8g', fat: '10g', carbs: '25g' }
      },
      {
        id: 4,
        name: 'Mango Kulfi Fusion',
        image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400',
        price: '₹175',
        originalPrice: '₹215',
        rating: '4.6',
        description: 'Traditional kulfi meets modern ice cream with Alphonso mango and cardamom',
        tags: ['Fusion', 'Traditional', 'Mango'],
        size: '1L',
        flavors: ['Alphonso Mango', 'Cardamom'],
        ingredients: ['Alphonso Mango', 'Condensed Milk', 'Cardamom', 'Pistachios'],
        nutritionPer100g: { calories: 189, protein: '4.1g', fat: '9g', carbs: '26g' }
      }
    ],
    'Shreekhand Varieties': [
      {
        id: 5,
        name: 'Rajwadi Kesar Shreekhand',
        image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400',
        price: '₹145',
        originalPrice: '₹180',
        rating: '4.9',
        description: 'Royal saffron shreekhand made with pure desi ghee and premium saffron',
        tags: ['Traditional', 'Saffron', 'Royal'],
        size: '500g',
        flavors: ['Kesar', 'Cardamom'],
        ingredients: ['Fresh Curd', 'Saffron', 'Sugar', 'Cardamom', 'Desi Ghee'],
        nutritionPer100g: { calories: 156, protein: '6.2g', fat: '5g', carbs: '22g' }
      },
      {
        id: 6,
        name: 'Mango Shreekhand',
        image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400',
        price: '₹125',
        originalPrice: '₹155',
        rating: '4.8',
        description: 'Seasonal mango shreekhand with real Alphonso mango pulp',
        tags: ['Seasonal', 'Mango', 'Fresh'],
        size: '500g',
        flavors: ['Alphonso Mango'],
        ingredients: ['Fresh Curd', 'Mango Pulp', 'Sugar', 'Cardamom'],
        nutritionPer100g: { calories: 142, protein: '5.8g', fat: '4g', carbs: '24g' }
      },
      {
        id: 7,
        name: 'Dry Fruit Shreekhand',
        image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
        price: '₹165',
        originalPrice: '₹200',
        rating: '4.7',
        description: 'Rich shreekhand loaded with almonds, pistachios, and cashews',
        tags: ['Premium', 'Dry Fruits', 'Healthy'],
        size: '500g',
        flavors: ['Mixed Nuts'],
        ingredients: ['Fresh Curd', 'Almonds', 'Pistachios', 'Cashews', 'Sugar'],
        nutritionPer100g: { calories: 178, protein: '7.1g', fat: '8g', carbs: '20g' }
      }
    ],
    'Kulfi Collection': [
      {
        id: 8,
        name: 'Malai Kulfi Sticks',
        image: 'https://images.unsplash.com/photo-1582716401301-b2407dc7563d?w=400',
        price: '₹95',
        originalPrice: '₹120',
        rating: '4.8',
        description: 'Traditional malai kulfi on sticks, rich and creamy with cardamom flavor',
        tags: ['Traditional', 'Stick', 'Creamy'],
        size: '6 Pieces',
        flavors: ['Malai', 'Cardamom'],
        ingredients: ['Full Fat Milk', 'Sugar', 'Cardamom', 'Almonds'],
        nutritionPer100g: { calories: 165, protein: '5.5g', fat: '7g', carbs: '22g' }
      },
      {
        id: 9,
        name: 'Pista Kulfi Premium',
        image: 'https://images.unsplash.com/photo-1576506295286-5cda18df43e7?w=400',
        price: '₹110',
        originalPrice: '₹140',
        rating: '4.9',
        description: 'Premium kulfi loaded with real pistachios and condensed milk',
        tags: ['Premium', 'Pistachio', 'Rich'],
        size: '4 Pieces',
        flavors: ['Pistachio'],
        ingredients: ['Condensed Milk', 'Pistachios', 'Cardamom', 'Sugar'],
        nutritionPer100g: { calories: 185, protein: '6.2g', fat: '9g', carbs: '21g' }
      }
    ],
    'Frozen Desserts': [
      {
        id: 10,
        name: 'Fruit Popsicles Mix',
        image: 'https://images.unsplash.com/photo-1488900128323-21503983a07e?w=400',
        price: '₹85',
        originalPrice: '₹110',
        rating: '4.6',
        description: 'Assorted fruit popsicles with real fruit chunks and natural flavors',
        tags: ['Healthy', 'Fruity', 'Kids Favorite'],
        size: '8 Pieces',
        flavors: ['Mixed Fruits'],
        ingredients: ['Real Fruit Pulp', 'Natural Flavors', 'Sugar', 'Water'],
        nutritionPer100g: { calories: 78, protein: '0.5g', fat: '0.2g', carbs: '19g' }
      },
      {
        id: 11,
        name: 'Chocolate Fudge Bars',
        image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400',
        price: '₹120',
        originalPrice: '₹150',
        rating: '4.8',
        description: 'Rich chocolate bars with fudge coating and crunchy nuts',
        tags: ['Chocolate', 'Crunchy', 'Premium'],
        size: '6 Pieces',
        flavors: ['Dark Chocolate'],
        ingredients: ['Dark Chocolate', 'Fudge', 'Nuts', 'Cream'],
        nutritionPer100g: { calories: 267, protein: '4.8g', fat: '16g', carbs: '26g' }
      }
    ],
    'Seasonal Specials': [
      {
        id: 12,
        name: 'Summer Mango Blast',
        image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400',
        price: '₹155',
        originalPrice: '₹190',
        rating: '4.9',
        description: 'Limited edition summer special with Alphonso mango and coconut',
        tags: ['Limited Edition', 'Summer Special', 'Mango'],
        size: '750ml',
        flavors: ['Alphonso Mango', 'Coconut'],
        ingredients: ['Alphonso Mango', 'Coconut Milk', 'Fresh Cream', 'Sugar'],
        nutritionPer100g: { calories: 172, protein: '3.2g', fat: '8g', carbs: '24g' }
      },
      {
        id: 13,
        name: 'Winter Spice Kulfi',
        image: 'https://images.unsplash.com/photo-1582716401301-b2407dc7563d?w=400',
        price: '₹135',
        originalPrice: '₹170',
        rating: '4.7',
        description: 'Warming winter kulfi with cinnamon, cardamom, and dry fruits',
        tags: ['Winter Special', 'Spiced', 'Warming'],
        size: '500ml',
        flavors: ['Spiced', 'Dry Fruits'],
        ingredients: ['Milk', 'Cinnamon', 'Cardamom', 'Mixed Dry Fruits', 'Jaggery'],
        nutritionPer100g: { calories: 158, protein: '5.1g', fat: '6g', carbs: '23g' }
      }
    ],
    'Bulk Packs': [
      {
        id: 14,
        name: 'Family Pack Assorted',
        image: 'https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=400',
        price: '₹450',
        originalPrice: '₹580',
        rating: '4.8',
        description: 'Family pack with 4 different flavors - perfect for parties and gatherings',
        tags: ['Family Pack', 'Assorted', 'Value Pack'],
        size: '2L (4x500ml)',
        flavors: ['Vanilla', 'Chocolate', 'Strawberry', 'Mango'],
        ingredients: ['Mixed Premium Ingredients'],
        nutritionPer100g: { calories: 195, protein: '4.2g', fat: '10g', carbs: '24g' }
      },
      {
        id: 15,
        name: 'Party Pack Kulfi',
        image: 'https://images.unsplash.com/photo-1576506295286-5cda18df43e7?w=400',
        price: '₹320',
        originalPrice: '₹400',
        rating: '4.9',
        description: 'Bulk pack of assorted kulfi sticks - perfect for celebrations',
        tags: ['Party Pack', 'Bulk', 'Celebration'],
        size: '20 Pieces',
        flavors: ['Malai', 'Pista', 'Kesar'],
        ingredients: ['Traditional Kulfi Ingredients'],
        nutritionPer100g: { calories: 175, protein: '5.8g', fat: '8g', carbs: '21g' }
      }
    ]
  };

  // Generate random additional products for variety
  const generateAdditionalProducts = (category) => {
    const baseProducts = icereamProducts[category] || [];
    return baseProducts;
  };

    // Handle Quick View
  const handleQuickView = async (product) => {
    setSelectedProduct(product);
    setIsQuickViewOpen(true);
  };

  // Close Quick View
  const closeQuickView = () => {
    setIsQuickViewOpen(false);
    setSelectedProduct(null);
  };

  // Load products based on category
  const loadProducts = (category) => {
    setLoading(true);
    setError(null);
    setShowAll(false);
    setItemsToShow(8);
    
    setTimeout(() => {
      const categoryProducts = generateAdditionalProducts(category);
      setAllProducts(categoryProducts);
      setProducts(categoryProducts.slice(0, 8));
      setLoading(false);
    }, 500); // Simulate loading time
  };

  // Handle View More/Less functionality
  const handleViewMore = () => {
    if (showAll) {
      // Show less - back to 8 items
      setProducts(allProducts.slice(0, 8));
      setShowAll(false);
      setItemsToShow(8);
      // Scroll to menu section
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    } else {
      // Show all items
      setProducts(allProducts);
      setItemsToShow(allProducts.length);
      setShowAll(true);
    }
  };

  useEffect(() => {
    loadProducts(activeCategory);
  }, [activeCategory]);

  return (
    <section id="menu" className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.05, 1],
              rotate: [0, 2, 0]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-6xl mb-4"
          >
            🍦
          </motion.div>
          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
            Our Ice Cream Menu
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Indulge in our premium collection of handcrafted ice creams, traditional kulfi, 
            and authentic shreekhand varieties made with the finest ingredients
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05,
                y: -3,
                boxShadow: "0 10px 25px rgba(0,0,0,0.15)"
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category.name)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-3 backdrop-blur-sm border ${
                activeCategory === category.name
                  ? `bg-gradient-to-r ${category.gradient} text-white shadow-lg border-white/30`
                  : 'bg-white/70 text-gray-700 hover:bg-white hover:text-gray-800 shadow-md border-gray-200 hover:border-gray-300'
              }`}
            >
              <motion.span
                animate={activeCategory === category.name ? {
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.2, 1]
                } : {}}
                transition={{ duration: 0.5 }}
                className="text-xl"
              >
                {category.emoji}
              </motion.span>
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Items Counter */}
        {!loading && !error && allProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-gray-200">
              <span className="text-2xl">📊</span>
              <span className="text-gray-700 font-medium">
                Showing {products.length} of {allProducts.length} items in {activeCategory}
              </span>
            </div>
          </motion.div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 border-4 border-gradient-to-r from-blue-500 to-purple-500 border-t-transparent rounded-full mb-4"
            />
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-4xl mb-2"
            >
              🍦
            </motion.div>
            <p className="text-gray-600 font-medium">Loading delicious treats...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">😔</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Oops! Something went wrong</h3>
            <p className="text-gray-600 mb-6">Error loading menu: {error}</p>
            <button
              onClick={() => loadProducts(activeCategory)}
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-semibold hover:shadow-lg transition-all duration-300"
            >
              Try Again
            </button>
          </div>
        )}

        {/* No Items State */}
        {!loading && !error && products.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No items found</h3>
            <p className="text-gray-600 mb-4">No items found for {activeCategory}</p>
            <p className="text-gray-500">Try selecting a different category</p>
          </div>
        )}

        {/* Menu Grid */}
        {!loading && !error && products.length > 0 && (
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            >
              {products.map((product, index) => (
                <motion.div
                  key={`${product.id}-${activeCategory}`}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -50, scale: 0.9 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: "easeOut"
                  }}
                  whileHover={{ 
                    y: -15, 
                    scale: 1.03,
                    rotateY: 5,
                    boxShadow: "0 25px 50px rgba(0,0,0,0.15)"
                  }}
                  className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 group border border-white/50"
                >
                  {/* Image Container */}
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                      whileHover={{ scale: 1.1 }}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x300/E3F2FD/1976D2?text=🍦+Ice+Cream';
                      }}
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                    
                    {/* Price Badge */}
                    <motion.div 
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="absolute top-4 left-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg"
                    >
                      {product.price}
                    </motion.div>
                    
                    {/* Original Price Badge */}
                    {product.originalPrice && (
                      <div className="absolute top-4 left-20 bg-red-500 text-white px-2 py-1 rounded-full text-xs line-through opacity-80">
                        {product.originalPrice}
                      </div>
                    )}
                    
                    {/* Rating Badge */}
                    <motion.div 
                      whileHover={{ scale: 1.1 }}
                      className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full font-bold text-sm shadow-lg flex items-center gap-1"
                    >
                      ⭐ {product.rating}
                    </motion.div>
                    
                    {/* Size Badge */}
                    <div className="absolute bottom-4 right-4 bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                      {product.size}
                    </div>
                    
                    {/* Overlay on Hover */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-sm"
                    >
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleQuickView(product)}
                        className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors shadow-lg flex items-center gap-2"
                      >
                        <span>👁️</span>
                        Quick View
                      </motion.button>
                    </motion.div>
                  </div>
                  
                  {/* Card Content */}
                  <div className="p-6">
                    <div className="mb-4">
                      <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
                        {product.description}
                      </p>
                    </div>
                    
                    {/* Flavors */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-1">
                        {product.flavors?.slice(0, 2).map((flavor, idx) => (
                          <span key={idx} className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-medium">
                            {flavor}
                          </span>
                        ))}
                        {product.flavors?.length > 2 && (
                          <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                            +{product.flavors.length - 2} more
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {/* Tags */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-1">
                        {product.tags?.slice(0, 2).map((tag, idx) => (
                          <span key={idx} className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 px-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        <span>🛒</span>
                        Add to Cart
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-3 border-2 border-pink-500 text-pink-500 rounded-xl hover:bg-pink-500 hover:text-white transition-all duration-300"
                      >
                        ❤️
                                            </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}

        {/* View More/Less Button */}
        {!loading && !error && allProducts.length > 8 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-12"
          >
            <motion.button
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
              }}
              whileTap={{ scale: 0.95 }}
              onClick={handleViewMore}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3 mx-auto"
            >
              <motion.span
                animate={{ 
                  rotate: showAll ? 180 : 0,
                  scale: [1, 1.2, 1]
                }}
                transition={{ duration: 0.3 }}
              >
                {showAll ? '⬆️' : '⬇️'}
              </motion.span>
              {showAll ? 'Show Less' : `View All ${allProducts.length} Items`}
              <motion.span
                animate={{ 
                  rotate: showAll ? 180 : 0,
                  scale: [1, 1.2, 1]
                }}
                transition={{ duration: 0.3 }}
              >
                {showAll ? '⬆️' : '⬇️'}
              </motion.span>
            </motion.button>
          </motion.div>
        )}

        {/* Fun Stats Section */}
        {!loading && !error && products.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-20 bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50"
          >
            <h3 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              🎉 Fun Facts About Our {activeCategory}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center p-6 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl"
              >
                <div className="text-4xl mb-3">🏆</div>
                <div className="text-2xl font-bold text-blue-600 mb-2">
                  {products.length}
                </div>
                <div className="text-gray-700 font-medium">
                  Premium Varieties Available
                </div>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center p-6 bg-gradient-to-br from-green-100 to-teal-100 rounded-2xl"
              >
                <div className="text-4xl mb-3">⭐</div>
                <div className="text-2xl font-bold text-green-600 mb-2">
                  {products.length > 0 ? 
                    (products.reduce((sum, p) => sum + parseFloat(p.rating), 0) / products.length).toFixed(1) 
                    : '0'
                  }
                </div>
                <div className="text-gray-700 font-medium">
                  Average Rating
                </div>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center p-6 bg-gradient-to-br from-pink-100 to-rose-100 rounded-2xl"
              >
                <div className="text-4xl mb-3">💰</div>
                <div className="text-2xl font-bold text-pink-600 mb-2">
                  ₹{products.length > 0 ? 
                    Math.round(products.reduce((sum, p) => sum + parseInt(p.price.replace('₹', '')), 0) / products.length)
                    : '0'
                  }
                </div>
                <div className="text-gray-700 font-medium">
                  Average Price
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* Special Offers Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 rounded-3xl p-8 text-white text-center shadow-2xl"
        >
          <motion.div
            animate={{ 
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-6xl mb-4"
          >
            🎁
          </motion.div>
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Special Offers Just For You!
          </h3>
          <p className="text-xl mb-6 opacity-90">
            Get 20% off on orders above ₹500 | Free delivery on bulk orders
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-purple-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-lg"
            >
              🛒 Order Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-purple-600 transition-colors"
            >
              📞 Call Us
            </motion.button>
          </div>
        </motion.div>

        {/* Customer Reviews Teaser */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            💬 What Our Customers Say
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Subhangi Tiwari",
                review: "Best ice cream in the city! The kulfi is absolutely divine.",
                rating: "⭐⭐⭐⭐⭐",
                avatar: "👩"
              },
              {
                name: "Rajesh Kumar",
                review: "Amazing quality and taste. My kids love the variety!",
                rating: "⭐⭐⭐⭐⭐",
                avatar: "👨"
              },
              {
                name: "Anita Patel",
                review: "Fresh ingredients and authentic flavors. Highly recommended!",
                rating: "⭐⭐⭐⭐⭐",
                avatar: "👩‍🦳"
              }
            ].map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/50"
              >
                <div className="text-4xl mb-3">{review.avatar}</div>
                <div className="text-2xl mb-2">{review.rating}</div>
                <p className="text-gray-700 italic mb-3">"{review.review}"</p>
                <p className="font-semibold text-gray-800">- {review.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl p-8 text-white text-center"
        >
          <motion.div
            animate={{ 
              bounce: [0, -10, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-5xl mb-4"
          >
            📧
          </motion.div>
          <h3 className="text-3xl font-bold mb-4">Stay Updated with Sweet Deals!</h3>
          <p className="text-xl mb-6 opacity-90">
            Subscribe to our newsletter for exclusive offers and new flavor announcements
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-full text-gray-800 font-medium focus:outline-none focus:ring-4 focus:ring-white/30"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-purple-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-lg"
            >
              Subscribe 🚀
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {isQuickViewOpen && selectedProduct && (
          <QuickViewModal
            product={selectedProduct}
            isOpen={isQuickViewOpen}
            onClose={closeQuickView}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Menu;


