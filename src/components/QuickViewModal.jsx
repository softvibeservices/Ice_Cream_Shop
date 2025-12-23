import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const QuickViewModal = ({ isOpen, onClose, product }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('Regular');

  if (!product) return null;

  const sizes = [
    { name: 'Small', price: parseFloat(product.price.replace('₹', '')) - 20, discount: '-₹20' },
    { name: 'Regular', price: parseFloat(product.price.replace('₹', '')), discount: '' },
    { name: 'Large', price: parseFloat(product.price.replace('₹', '')) + 30, discount: '+₹30' }
  ];

  const getCurrentPrice = () => {
    const sizePrice = sizes.find(size => size.name === selectedSize)?.price || parseFloat(product.price.replace('₹', ''));
    return (sizePrice * quantity).toFixed(0);
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const getIngredients = () => {
    if (!product.ingredients) return [];
    return product.ingredients.slice(0, 8); // Show first 8 ingredients
  };

  const getNutritionInfo = () => {
    if (!product.nutritionPer100g) return null;
    return product.nutritionPer100g;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors shadow-lg"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="grid md:grid-cols-2 gap-0">
              {/* Image Section */}
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 md:h-full object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x300/E3F2FD/1976D2?text=🍦+Ice+Cream';
                  }}
                />
                
                {/* Image Overlay Info */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <div className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full font-semibold text-sm flex items-center gap-1">
                    ⭐ {product.rating}
                  </div>
                  <div className="bg-blue-500 text-white px-3 py-1 rounded-full font-semibold text-sm">
                    {product.size}
                  </div>
                </div>

                {/* Price Badge */}
                <div className="absolute bottom-4 right-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg">
                  ₹{getCurrentPrice()}
                </div>

                {/* Original Price Badge */}
                {product.originalPrice && (
                  <div className="absolute bottom-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm line-through opacity-80">
                    {product.originalPrice}
                  </div>
                )}
              </div>

              {/* Content Section */}
              <div className="p-6 md:p-8">
                {/* Header */}
                <div className="mb-6">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                    {product.name}
                  </h2>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.tags?.map((tag, index) => (
                      <span key={index} className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed">
                    {product.description || "A delicious ice cream crafted with premium ingredients and authentic flavors, perfect for any occasion."}
                  </p>
                </div>

                {/* Flavors */}
                {product.flavors && product.flavors.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Available Flavors</h3>
                    <div className="flex flex-wrap gap-2">
                      {product.flavors.map((flavor, index) => (
                        <span key={index} className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm font-medium">
                          🍦 {flavor}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Size Selection */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Size</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {sizes.map((size) => (
                      <button
                        key={size.name}
                        onClick={() => setSelectedSize(size.name)}
                        className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                          selectedSize === size.name
                            ? 'border-blue-500 bg-blue-50 text-blue-600'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="font-semibold">{size.name}</div>
                        <div className="text-sm text-gray-500">₹{size.price.toFixed(0)}</div>
                        {size.discount && (
                          <div className="text-xs text-blue-500">{size.discount}</div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Ingredients */}
                {getIngredients().length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Key Ingredients</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {getIngredients().map((ingredient, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          <span>{ingredient}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Nutrition Info */}
                {getNutritionInfo() && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Nutrition (per 100g)</h3>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="bg-orange-50 p-2 rounded-lg">
                        <span className="text-orange-600 font-medium">Calories: </span>
                        <span className="text-gray-700">{getNutritionInfo().calories}</span>
                      </div>
                      <div className="bg-green-50 p-2 rounded-lg">
                        <span className="text-green-600 font-medium">Protein: </span>
                        <span className="text-gray-700">{getNutritionInfo().protein}</span>
                      </div>
                      <div className="bg-blue-50 p-2 rounded-lg">
                        <span className="text-blue-600 font-medium">Fat: </span>
                        <span className="text-gray-700">{getNutritionInfo().fat}</span>
                      </div>
                      <div className="bg-purple-50 p-2 rounded-lg">
                        <span className="text-purple-600 font-medium">Carbs: </span>
                        <span className="text-gray-700">{getNutritionInfo().carbs}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Quantity Selection */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Quantity</h3>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border-2 border-gray-200 rounded-lg">
                      <button
                        onClick={() => handleQuantityChange(-1)}
                        className="p-2 hover:bg-gray-100 transition-colors"
                        disabled={quantity <= 1}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                        </svg>
                      </button>
                      <span className="px-4 py-2 font-semibold min-w-[3rem] text-center">{quantity}</span>
                      <button
                        onClick={() => handleQuantityChange(1)}
                        className="p-2 hover:bg-gray-100 transition-colors"
                        disabled={quantity >= 10}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>
                    <div className="text-sm text-gray-500">
                      Total: <span className="font-semibold text-blue-600">₹{getCurrentPrice()}</span>
                    </div>
                  </div>
                </div>

                                {/* Action Buttons */}
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 px-6 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                    </svg>
                    Add to Cart
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="p-3 border-2 border-pink-500 text-pink-500 rounded-lg hover:bg-pink-500 hover:text-white transition-all duration-300"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  </motion.button>
                </div>

                {/* Additional Info */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Ready in 5 min</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                      <span>Free Delivery</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Fresh & Cold</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      <span>Made with Love</span>
                    </div>
                  </div>
                </div>

                {/* Special Offers */}
                <div className="mt-6 p-4 bg-gradient-to-r from-orange-50 to-pink-50 rounded-lg border border-orange-200">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">🎁</span>
                    <h4 className="font-semibold text-orange-700">Special Offers</h4>
                  </div>
                  <div className="text-sm text-orange-600 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-orange-400 rounded-full"></span>
                      <span>Buy 2 get 10% off</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-orange-400 rounded-full"></span>
                      <span>Free delivery on orders above ₹300</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-orange-400 rounded-full"></span>
                      <span>Loyalty points: Earn {Math.floor(getCurrentPrice() / 10)} points</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default QuickViewModal;
