// src\components\About.jsx

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const [activeTab, setActiveTab] = useState('story');

  const stats = [
    { number: "2014", label: "Established", icon: "🎯" },
    { number: "25K+", label: "Happy Customers", icon: "😊" },
    { number: "50+", label: "Products Range", icon: "🍦" },
    { number: "4.8★", label: "Customer Rating", icon: "⭐" }
  ];

  const team = [
    {
      name: "Shravan Tiwari",
      role: "Founder & Owner",
      image: "👨‍💼",
      specialty: "Business Operations & Customer Relations"
    },
    {
      name: "Rajesh Patel",
      role: "Distribution Manager",
      image: "👨‍🚚",
      specialty: "Logistics & Delivery"
    },
    {
      name: "Priya Sharma",
      role: "Quality Controller",
      image: "👩‍🔬",
      specialty: "Product Quality & Cold Chain"
    }
  ];

  const values = [
    {
      icon: "❄️",
      title: "Always Fresh",
      description: "We maintain strict cold chain to ensure products reach you fresh and delicious."
    },
    {
      icon: "🏆",
      title: "Premium Quality",
      description: "Only the finest Shreeji's IceMagic products with authentic taste and quality."
    },
    {
      icon: "🤝",
      title: "Trusted Partner",
      description: "Reliable wholesale distributor serving Kutch-Gandhidham with dedication."
    },
    {
      icon: "💝",
      title: "Customer First",
      description: "Your satisfaction is our priority, from bulk orders to party arrangements."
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

  return (
    <section id="about" className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-white py-20">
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
              🍦 About Aman Sales
            </span>
          </motion.div>
          
          <motion.h2 
            variants={itemVariants}
            className="text-5xl md:text-6xl font-bold text-gray-800 mb-6"
          >
            Our Story,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500">
              Our Sweet Journey
            </span>
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            From a small shop to Kutch-Gandhidham's trusted ice cream distributor,
            discover the sweet journey that makes Aman Sales your go-to dairy partner.
          </motion.p>
        </motion.div>

        {/* Hero Story Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-20"
        >
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Left Content */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="text-6xl mb-6">🍦</div>
              <h3 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
                A Sweet Success Story
              </h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Established in 2012, Aman Sales began as a small retail shop with a vision - 
                to bring the finest ice creams and dairy products to every corner of Kutch-Gandhidham.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Today, we're proud to be the leading wholesale distributor of Shreeji's IceMagic products,
                serving thousands of retailers, restaurants, and families with premium quality dairy delights.
              </p>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-full font-semibold text-lg hover:shadow-lg transition-all duration-300 w-fit"
              >
                Our Products 🍨
              </motion.button>
            </div>

            {/* Right Visual */}
            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 p-8 lg:p-12 flex items-center justify-center relative overflow-hidden">
              <motion.div
                animate={{
                  y: [-10, 10, -10],
                  rotate: [-5, 5, -5]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="text-9xl filter drop-shadow-2xl"
              >
                🍦
              </motion.div>
              
              {/* Floating Elements */}
              <motion.div
                animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 right-10 text-4xl"
              >
                🥛
              </motion.div>
              <motion.div
                animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-20 left-10 text-3xl"
              >
                🧊
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-3xl font-bold text-gray-800 mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Values Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <motion.h3 
            variants={itemVariants}
            className="text-3xl lg:text-4xl font-bold text-center text-gray-800 mb-12"
          >
            What We Stand For
          </motion.h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <motion.h3 
            variants={itemVariants}
            className="text-3xl lg:text-4xl font-bold text-center text-gray-800 mb-12"
          >
            Meet Our Team
          </motion.h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="text-6xl mb-4">{member.image}</div>
                <h4 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h4>
                <p className="text-blue-600 font-semibold mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.specialty}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl p-8 lg:p-12 text-white text-center"
        >
          <h3 className="text-3xl lg:text-4xl font-bold mb-6">Join Our Sweet Journey!</h3>
          <p className="text-xl mb-8 opacity-90">
            Experience the quality and service that makes Aman Sales the trusted choice in Kutch-Gandhidham
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300"
            >
              Order Now 🛒
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              Contact Us 📞
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
