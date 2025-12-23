// src\components\Services.jsx


import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Services = () => {
  const [activeService, setActiveService] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);

  const services = [
    {
      id: 1,
      title: "Fast Delivery",
      subtitle: "Fresh & Cold",
      description: "Get your favorite ice creams and dairy products delivered fresh and cold to your doorstep within 30 minutes.",
      icon: "🚚",
      features: ["30-min delivery", "Cold chain maintained", "Fresh products", "GPS tracking"],
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      stats: { time: "25 min", rating: "4.9★", orders: "5K+" }
    },
    {
      id: 2,
      title: "Bulk Ordering",
      subtitle: "Wholesale Rates",
      description: "Special wholesale rates for bulk orders. Perfect for retailers, restaurants, and large events in Kutch-Gandhidham.",
      icon: "📦",
      features: ["Wholesale pricing", "Large quantities", "Flexible delivery", "Credit terms"],
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-50",
      stats: { minimum: "50+ units", discount: "20%", clients: "200+" }
    },
    {
      id: 3,
      title: "Party Orders",
      subtitle: "Special Events",
      description: "Make your celebrations sweeter with our party packages. Custom ice cream arrangements for all occasions.",
      icon: "🎉",
      features: ["Party packages", "Custom arrangements", "Event planning", "All occasions"],
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      stats: { parties: "300+", guests: "25K+", rating: "4.9★" }
    },
    {
      id: 4,
      title: "Online Ordering",
      subtitle: "Easy & Convenient",
      description: "Order your favorite Shreeji's IceMagic products online. Browse our complete range and get doorstep delivery.",
      icon: "📱",
      features: ["Mobile friendly", "Easy ordering", "Product catalog", "Secure payment"],
      color: "from-green-500 to-teal-500",
      bgColor: "bg-green-50",
      stats: { users: "10K+", orders: "50K+", rating: "4.7★" }
    },
    {
      id: 5,
      title: "Premium Products",
      subtitle: "Shreeji's IceMagic",
      description: "Authentic ice creams, fresh shreekhand, and premium dairy products made with traditional methods and quality ingredients.",
      icon: "🍦",
      features: ["Premium quality", "Traditional recipes", "Fresh ingredients", "Authentic taste"],
      color: "from-amber-500 to-orange-500",
      bgColor: "bg-amber-50",
      stats: { products: "50+", experience: "10 yrs", rating: "5.0★" }
    },
    {
      id: 6,
      title: "24/7 Support",
      subtitle: "Always Available",
      description: "Our dedicated customer support team is available round the clock to assist you with orders and queries.",
      icon: "🎧",
      features: ["24/7 availability", "Phone support", "Quick response", "Order assistance"],
      color: "from-indigo-500 to-purple-500",
      bgColor: "bg-indigo-50",
      stats: { response: "< 5 min", satisfaction: "95%", support: "24/7" }
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
       scale: 1,
       opacity: 1,
      transition: { duration: 0.5 }
    },
    hover: {
       scale: 1.05,
      y: -10,
      transition: { duration: 0.3 }
    }
  };

  return (
    <section id="services" className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-2 rounded-full text-sm font-semibold mb-4">
              🍦 Our Services
            </span>
          </motion.div>
          
          <motion.h2 
            variants={itemVariants}
            className="text-5xl md:text-6xl font-bold text-gray-800 mb-6"
          >
            Sweet Service,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500">
              Every Time
            </span>
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            We're committed to providing exceptional service for all your ice cream and dairy needs.
            From fresh delivery to bulk orders, Shreeji's IceMagic has got you covered in Kutch-Gandhidham.
          </motion.p>
        </motion.div>

        {/* Featured Service Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Left Content */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <motion.div
                  key={activeService}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="text-6xl mb-6">{services[activeService].icon}</div>
                  <h3 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
                    {services[activeService].title}
                  </h3>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    {services[activeService].description}
                  </p>
                  
                  {/* Features */}
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {services[activeService].features.map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-2 text-gray-700"
                      >
                        <span className="text-green-500">✓</span>
                        <span className="text-sm font-medium">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex gap-6">
                    {Object.entries(services[activeService].stats).map(([key, value], index) => (
                      <div key={index} className="text-center">
                        <div className="text-2xl font-bold text-gray-800">{value}</div>
                        <div className="text-sm text-gray-500 capitalize">{key}</div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Right Visual */}
              <div className={`${services[activeService].bgColor} p-8 lg:p-12 flex items-center justify-center relative overflow-hidden`}>
                <motion.div
                  key={activeService}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  className="text-9xl filter drop-shadow-2xl"
                >
                  {services[activeService].icon}
                </motion.div>
                
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-10 right-10 w-20 h-20 bg-white rounded-full"></div>
                  <div className="absolute bottom-10 left-10 w-16 h-16 bg-white rounded-full"></div>
                  <div className="absolute top-1/2 left-10 w-12 h-12 bg-white rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Service Navigation */}
            <div className="p-6 bg-gray-50 border-t">
              <div className="flex flex-wrap justify-center gap-2">
                {services.map((service, index) => (
                  <button
                    key={service.id}
                    onClick={() => setActiveService(index)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      activeService === index
                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                        : 'bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                    }`}
                  >
                    {service.icon} {service.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover="hover"
              onHoverStart={() => setHoveredCard(index)}
              onHoverEnd={() => setHoveredCard(null)}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group cursor-pointer"
              onClick={() => setActiveService(index)}
            >
              {/* Card Header */}
              <div className={`h-32 bg-gradient-to-r ${service.color} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative z-10 p-6 text-white">
                  <div className="text-3xl mb-2">{service.icon}</div>
                  <h3 className="text-xl font-bold">{service.title}</h3>
                  <p className="text-sm opacity-90">{service.subtitle}</p>
                </div>
                
                {/* Animated Background */}
                <motion.div
                  animate={hoveredCard === index ? { scale: 1.2, rotate: 45 } : { scale: 1, rotate: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute -top-10 -right-10 w-20 h-20 bg-white/20 rounded-full"
                />
              </div>

              {/* Card Content */}
              <div className="p-6">
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {service.description}
                </p>
                
                {/* Features List */}
                <div className="space-y-2 mb-4">
                  {service.features.slice(0, 2).map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2 text-sm text-gray-700">
                      <span className="text-green-500 text-xs">✓</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-2 px-4 rounded-lg font-semibold text-sm transition-all duration-300 bg-gradient-to-r ${service.color} text-white hover:shadow-lg`}
                >
                  Learn More
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Why Choose Us Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl p-8 lg:p-12 text-white text-center"
        >
          <h3 className="text-3xl lg:text-4xl font-bold mb-6">Why Choose Shreeji's IceMagic?</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: "❄️", title: "Always Fresh", desc: "Cold chain maintained" },
              { icon: "🏆", title: "Premium Quality", desc: "Best dairy products" },
              { icon: "🍦", title: "Authentic Taste", desc: "Traditional recipes" },
              { icon: "💝", title: "Customer Love", desc: "95% satisfaction rate" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl mb-3">{item.icon}</div>
                <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                <p className="text-white/90 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <h3 className="text-3xl font-bold text-gray-800 mb-6">Ready to Experience Our Sweet Services?</h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-full font-semibold text-lg hover:shadow-lg transition-all duration-300"
            >
              Order Now 🍦
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-blue-500 text-blue-500 px-8 py-3 rounded-full font-semibold text-lg hover:bg-blue-500 hover:text-white transition-all duration-300"
            >
              Contact Us 📞
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;


