import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Products", href: "#products" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" }
  ];

  const services = [
    { name: "Bulk Orders", icon: "📦" },
    { name: "Party Catering", icon: "🎉" },
    { name: "Custom Cakes", icon: "🎂" },
    { name: "Wholesale Supply", icon: "🏪" },
    { name: "Home Delivery", icon: "🚚" }
  ];

  const socialLinks = [
    { name: "Facebook", icon: "📘", color: "hover:text-blue-500" },
    { name: "Instagram", icon: "📷", color: "hover:text-pink-500" },
    { name: "WhatsApp", icon: "💬", color: "hover:text-green-500" },
    { name: "YouTube", icon: "📺", color: "hover:text-red-500" }
  ];

  const contactInfo = [
    { icon: "📍", text: "Shop No. 15, Main Market, Kutch-Gandhidham, Gujarat" },
    { icon: "📞", text: "+91 98765 43210" },
    { icon: "✉️", text: "amansales.icecream@gmail.com" },
    { icon: "🕒", text: "Mon-Sat: 8 AM - 9 PM | Sun: 9 AM - 8 PM" }
  ];

  const products = [
    { name: "Premium Ice Creams", icon: "🍦" },
    { name: "Fresh Shreekhand", icon: "🥛" },
    { name: "Dairy Products", icon: "🧀" },
    { name: "Frozen Desserts", icon: "🍨" },
    { name: "Milk Products", icon: "🥛" }
  ];

  return (
    <footer className="bg-gradient-to-br from-blue-900 via-cyan-800 to-blue-900 text-white relative overflow-hidden">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="flex items-center mb-6">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="text-4xl mr-3"
              >
                🍦
              </motion.div>
              <h3 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Aman Sales
              </h3>
            </div>
            <p className="text-blue-100 mb-6 leading-relaxed">
              Your trusted partner for premium ice creams and fresh dairy products in Kutch-Gandhidham. 
              Serving quality frozen delights and dairy goodness since years.
            </p>
            
            {/* Specialties */}
            <div className="mb-6">
              <h5 className="text-cyan-400 font-semibold mb-3">Our Specialties:</h5>
              <div className="flex flex-wrap gap-2">
                <span className="bg-blue-800/50 px-3 py-1 rounded-full text-sm">🍦 Premium Ice Creams</span>
                <span className="bg-blue-800/50 px-3 py-1 rounded-full text-sm">🥛 Fresh Shreekhand</span>
                <span className="bg-blue-800/50 px-3 py-1 rounded-full text-sm">🎂 Custom Cakes</span>
              </div>
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`text-2xl ${social.color} transition-all duration-300`}
                  title={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold mb-6 text-cyan-400">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 5 }}
                    className="text-blue-100 hover:text-cyan-400 transition-all duration-300 flex items-center group"
                  >
                    <span className="mr-2 group-hover:text-cyan-400">→</span>
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold mb-6 text-cyan-400">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="text-blue-100 hover:text-cyan-400 transition-all duration-300 flex items-center group cursor-pointer"
                  >
                    <span className="mr-3 text-lg group-hover:scale-110 transition-transform duration-300">
                      {service.icon}
                    </span>
                    {service.name}
                  </motion.div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-xl font-bold mb-6 text-cyan-400">Contact Info</h4>
            <ul className="space-y-4">
              {contactInfo.map((info, index) => (
                <li key={index}>
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="text-blue-100 hover:text-cyan-400 transition-all duration-300 flex items-start group"
                  >
                    <span className="mr-3 text-lg mt-0.5 group-hover:scale-110 transition-transform duration-300">
                      {info.icon}
                    </span>
                    <span className="leading-relaxed text-sm">{info.text}</span>
                  </motion.div>
                </li>
              ))}
            </ul>
            
            {/* Quick Contact Buttons */}
            <div className="mt-6 space-y-2">
              <motion.a
                href="tel:+919876543210"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="block bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300"
              >
                📞 Call Now
              </motion.a>
              <motion.a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="block bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300"
              >
                💬 WhatsApp
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Business Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-blue-700"
        >
          <div className="grid md:grid-cols-2 gap-8">
            {/* Business Hours & Info */}
            <div>
              <h4 className="text-xl font-bold mb-4 text-cyan-400">Business Information</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-blue-800/30 p-4 rounded-lg">
                  <h5 className="font-semibold text-cyan-300 mb-2">🕒 Business Hours</h5>
                  <p className="text-sm text-blue-100">Monday - Saturday: 8 AM - 9 PM</p>
                  <p className="text-sm text-blue-100">Sunday: 9 AM - 8 PM</p>
                </div>
                <div className="bg-blue-800/30 p-4 rounded-lg">
                  <h5 className="font-semibold text-cyan-300 mb-2">🚚 Delivery Info</h5>
                  <p className="text-sm text-blue-100">Free delivery on bulk orders</p>
                  <p className="text-sm text-blue-100">Cold chain maintained</p>
                </div>
              </div>
            </div>

            {/* Newsletter/Updates */}
            <div>
              <h4 className="text-xl font-bold mb-4 text-cyan-400">Stay Updated! 📱</h4>
              <p className="text-blue-100 mb-4 text-sm">
                Get notified about new flavors, bulk order discounts, and special offers.
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="tel"
                  placeholder="Enter your WhatsApp number"
                  className="flex-1 px-4 py-2 rounded-lg bg-blue-800/50 border border-blue-600 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 text-sm"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 text-sm"
                >
                  Subscribe 🔔
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-blue-700 bg-blue-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            
            {/* Copyright */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-blue-200 text-sm mb-4 md:mb-0 text-center md:text-left"
            >
              © 2024 Aman Sales. All rights reserved. Made with ❄️ for ice cream lovers in Kutch-Gandhidham.
            </motion.div>

            {/* Payment Methods */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex items-center space-x-4"
            >
              <span className="text-blue-200 text-sm mr-2">We Accept:</span>
              <div className="flex space-x-2">
                {['💳', '💰', '📱', '🏦'].map((payment, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.2, y: -2 }}
                    className="text-2xl cursor-pointer"
                    title={['Card', 'Cash', 'UPI', 'Bank Transfer'][index]}
                  >
                    {payment}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Back to Top */}
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white p-3 rounded-full hover:shadow-lg transition-all duration-300 mt-4 md:mt-0"
              title="Back to Top"
            >
              ⬆️
            </motion.button>
          </div>
        </div>
      </div>

           {/* Floating Elements */}
      <div className="absolute top-10 left-10 opacity-10">
        <motion.div
          animate={{ 
            y: [-10, 10, -10],
            rotate: [0, 5, -5, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-6xl"
        >
          🍦
        </motion.div>
      </div>
      
      <div className="absolute bottom-20 right-10 opacity-10">
        <motion.div
          animate={{
            y: [10, -10, 10],
            rotate: [0, -5, 5, 0]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-4xl"
        >
          🍨
        </motion.div>
      </div>

      <div className="absolute top-1/2 right-20 opacity-5">
        <motion.div
          animate={{
            y: [-15, 15, -15],
            x: [-5, 5, -5],
            rotate: [0, 10, -10, 0]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-5xl"
        >
          🥛
        </motion.div>
      </div>

      <div className="absolute bottom-1/3 left-20 opacity-5">
        <motion.div
          animate={{
            y: [8, -8, 8],
            rotate: [0, -8, 8, 0]
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-3xl"
        >
          🎂
        </motion.div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-1/4 text-8xl">🍦</div>
        <div className="absolute top-40 right-1/4 text-6xl">🍨</div>
        <div className="absolute bottom-40 left-1/3 text-7xl">🥛</div>
        <div className="absolute bottom-20 right-1/3 text-5xl">🎂</div>
        <div className="absolute top-1/3 left-1/2 text-4xl">❄️</div>
      </div>

      {/* Additional Business Info Strip */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-r from-cyan-600 to-blue-600 py-2">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-6 text-white text-sm">
            <div className="flex items-center">
              <span className="mr-2">❄️</span>
              <span>Cold Chain Maintained</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">🚚</span>
              <span>Free Bulk Delivery</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">🏪</span>
              <span>Wholesale Available</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">🎉</span>
              <span>Party Orders Welcome</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">📞</span>
              <span>24/7 Order Support</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

