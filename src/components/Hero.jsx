// src\components\Hero.jsx






import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [nextSlide, setNextSlide] = useState(1);

  const heroSlides = [
    {
      title: "Premium Ice Creams",
      subtitle: "Wholesale distributor of Shreeji's IceMagic in Kutch-Gandhidham",
      image: "🍦",
      bgGradient: "from-blue-400 via-cyan-500 to-teal-600",
      floatingElements: ["🍧", "🍨", "🧊"]
    },
    {
      title: "Fresh Shreekhand",
      subtitle: "Traditional dairy products delivered fresh daily",
      image: "🥛",
      bgGradient: "from-purple-400 via-pink-500 to-rose-600",
      floatingElements: ["🧈", "🥄", "🍯"]
    },
    {
      title: "Bulk Orders",
      subtitle: "Special rates for party orders and wholesale purchases",
      image: "📦",
      bgGradient: "from-indigo-500 via-blue-500 to-cyan-600",
      floatingElements: ["🎉", "🛒", "💰"]
    },
    {
      title: "Explore Our Flavors",
      subtitle: "Rajwadi Shreekhand • Mango Delight • Kesar Pista • Vanilla Crunch",
      image: "🍨",
      bgGradient: "from-orange-400 via-amber-500 to-yellow-600",
      floatingElements: ["🥭", "🌰", "🍫"],
      tags: ["Most Loved", "Summer Special", "Kid's Favorite"]
    },
    {
      title: "We Deliver Across Kutch!",
      subtitle: "Daily Delivery • Cold-Storage Vans • On-Time Guarantee",
      image: "🚚",
      bgGradient: "from-green-400 via-emerald-500 to-teal-600",
      floatingElements: ["📍", "❄️", "⏰"]
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => {
        const next = (prev + 1) % heroSlides.length;
        setNextSlide((next + 1) % heroSlides.length);
        return next;
      });
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Enhanced animation variants for seamless transitions
  const backgroundVariants = {
    initial: {
      opacity: 0,
      scale: 1.1,
      filter: "blur(10px)"
    },
    animate: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 1.5,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      filter: "blur(5px)",
      transition: {
        duration: 1.2,
        ease: [0.55, 0.06, 0.68, 0.19]
      }
    }
  };

  const contentVariants = {
    initial: {
      opacity: 0,
      y: 60,
      scale: 0.95
    },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94],
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    },
    exit: {
      opacity: 0,
      y: -40,
      scale: 1.05,
      transition: {
        duration: 0.8,
        ease: [0.55, 0.06, 0.68, 0.19]
      }
    }
  };

  const itemVariants = {
    initial: {
      opacity: 0,
      y: 40,
      rotateX: 15
    },
    animate: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const imageVariants = {
    initial: {
      opacity: 0,
      scale: 0.8,
      rotate: -10,
      y: 50
    },
    animate: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      y: 0,
      transition: {
        duration: 1.5,
        ease: [0.34, 1.56, 0.64, 1],
        delay: 0.5
      }
    },
    exit: {
      opacity: 0,
      scale: 1.2,
      rotate: 10,
      y: -30,
      transition: {
        duration: 0.8,
        ease: [0.55, 0.06, 0.68, 0.19]
      }
    }
  };

  const floatingVariants = {
    animate: (index) => ({
      y: [-15 - index * 3, 15 + index * 3, -15 - index * 3],
      x: [-8 + index * 2, 8 - index * 2, -8 + index * 2],
      rotate: [-10 + index * 5, 10 - index * 5, -10 + index * 5],
      scale: [0.9, 1.1, 0.9],
      transition: {
        duration: 6 + index * 0.5,
        repeat: Infinity,
        ease: "easeInOut",
        delay: index * 0.3
      }
    })
  };

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      {/* Layered Background System for Seamless Transitions */}
      <div className="absolute inset-0">
        <AnimatePresence>
          <motion.div
            key={`bg-${currentSlide}`}
            variants={backgroundVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className={`absolute inset-0 bg-gradient-to-br ${heroSlides[currentSlide].bgGradient}`}
          />
        </AnimatePresence>
        
        {/* Overlay to ensure smooth color transitions */}
        <div className="absolute inset-0 bg-black/5" />
      </div>

      {/* Enhanced Animated Background Elements */}
      <div className="absolute inset-0 opacity-15">
        <motion.div 
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-20 w-32 h-32 md:w-40 md:h-40 bg-white rounded-full blur-3xl"
        />
        <motion.div 
          animate={{
            scale: [1.2, 0.8, 1.2],
            rotate: [360, 180, 0],
            opacity: [0.4, 0.7, 0.4]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-40 right-32 w-24 h-24 md:w-32 md:h-32 bg-white rounded-full blur-2xl"
        />
        <motion.div 
          animate={{
            scale: [1, 1.6, 1],
            x: [-30, 30, -30],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-32 left-1/4 w-36 h-36 md:w-48 md:h-48 bg-white rounded-full blur-3xl"
        />
        <motion.div 
          animate={{
            scale: [1.4, 0.9, 1.4],
            y: [-20, 20, -20],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 right-20 w-28 h-28 md:w-36 md:h-36 bg-white rounded-full blur-2xl"
        />
      </div>

      {/* Main Content with Seamless Transitions */}
      <div className="relative z-10 min-h-screen flex items-center pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${currentSlide}`}
              variants={contentVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
            >
              {/* Left Content */}
              <div className="text-white space-y-4 md:space-y-6 lg:space-y-8">
                <motion.div variants={itemVariants} className="space-y-4 md:space-y-6">
                  <motion.span
                    initial={{ opacity: 0, x: -60, rotateY: -15 }}
                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                    transition={{ delay: 0.2, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="inline-block bg-white/25 backdrop-blur-md px-4 py-2 md:px-6 md:py-3 lg:px-8 lg:py-4 rounded-full text-xs md:text-sm font-semibold border border-white/30 shadow-2xl"
                  >
                    🍨 Welcome to AMAN SALES
                  </motion.span>
                  
                  <motion.h1
                    variants={itemVariants}
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
                  >
                    {heroSlides[currentSlide].title.split(' ').map((word, index) => (
                      <motion.span
                        key={`${currentSlide}-word-${index}`}
                        initial={{ opacity: 0, y: 80, rotateX: 20 }}
                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                        transition={{
                          delay: 0.6 + index * 0.15,
                          duration: 1.2,
                          ease: [0.25, 0.46, 0.45, 0.94]
                        }}
                        className="inline-block mr-2 md:mr-4 drop-shadow-2xl"
                      >
                        {word}
                      </motion.span>
                    ))}
                  </motion.h1>
                  
                  <motion.p
                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 1, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-white/95 max-w-lg leading-relaxed drop-shadow-lg"
                  >
                    {heroSlides[currentSlide].subtitle}
                  </motion.p>

                  {/* Enhanced Tags */}
                  {heroSlides[currentSlide].tags && (
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.2, duration: 0.8 }}
                      className="flex flex-wrap gap-2 md:gap-3"
                    >
                      {heroSlides[currentSlide].tags.map((tag, index) => (
                        <motion.span
                          key={`${currentSlide}-tag-${index}`}
                          initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                          animate={{ opacity: 1, scale: 1, rotate: 0 }}
                          transition={{
                            delay: 1.4 + index * 0.1,
                            duration: 0.8,
                            type: "spring",
                            stiffness: 200
                          }}
                          className="bg-white/25 backdrop-blur-md px-3 py-2 md:px-4 md:py-2 lg:px-5 lg:py-3 rounded-full text-xs md:text-sm font-medium border border-white/40 shadow-xl"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </motion.div>
                  )}
                </motion.div>

                {/* Enhanced CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6, duration: 0.8 }}
                  className="flex flex-col sm:flex-row gap-3 md:gap-4"
                >
                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                      y: -3
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white text-blue-600 px-6 py-3 md:px-8 md:py-4 lg:px-12 lg:py-5 rounded-full font-bold text-sm md:text-base lg:text-lg hover:bg-gray-50 transition-all duration-500 shadow-2xl"
                  >
                    Order Now 🛒
                  </motion.button>
                  
                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: "rgba(255,255,255,0.15)",
                      y: -3
                    }}
                    whileTap={{ scale: 0.95 }}
                                        className="border-2 border-white text-white px-6 py-3 md:px-8 md:py-4 lg:px-12 lg:py-5 rounded-full font-bold text-sm md:text-base lg:text-lg hover:bg-white hover:text-blue-600 transition-all duration-500 backdrop-blur-md shadow-2xl"
                  >
                    View Products 📋
                  </motion.button>
                </motion.div>
                
                {/* Enhanced Stats */}
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.8, duration: 0.8 }}
                  className="grid grid-cols-3 gap-3 md:gap-6 lg:gap-8 pt-4 md:pt-6 lg:pt-8"
                >
                  {[
                    { number: "1000+", label: "Happy Customers", icon: "😊" },
                    { number: "25+", label: "Dairy Products", icon: "🥛" },
                    { number: "4.8★", label: "Customer Rating", icon: "⭐" }
                  ].map((stat, index) => (
                    <motion.div
                      key={`${currentSlide}-stat-${index}`}
                      initial={{ opacity: 0, scale: 0.3, rotateY: -30 }}
                      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                      transition={{
                        delay: 2 + index * 0.15,
                        duration: 1,
                        type: "spring",
                        stiffness: 200
                      }}
                      whileHover={{
                        scale: 1.1,
                        y: -5,
                        boxShadow: "0 15px 30px rgba(0,0,0,0.2)"
                      }}
                      className="text-center bg-white/15 backdrop-blur-md rounded-xl md:rounded-2xl p-3 md:p-4 lg:p-6 border border-white/30 shadow-2xl"
                    >
                      <motion.div
                        animate={{
                          scale: [1, 1.2, 1],
                          rotate: [0, 10, 0]
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: index * 0.5
                        }}
                        className="text-lg md:text-2xl lg:text-3xl mb-1 md:mb-2"
                      >
                        {stat.icon}
                      </motion.div>
                      <div className="text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold drop-shadow-lg">{stat.number}</div>
                      <div className="text-white/90 text-xs md:text-sm font-medium">{stat.label}</div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Right Content - Enhanced Product Illustration */}
              <motion.div className="relative flex justify-center items-center order-first lg:order-last">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`image-${currentSlide}`}
                    variants={imageVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="relative"
                  >
                    {/* Glow Effect */}
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.6, 0.3]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="absolute inset-0 bg-white/30 rounded-full blur-3xl scale-150"
                    />
                    
                    {/* Main Product Icon */}
                    <motion.div
                      animate={{
                        y: [-8, 8, -8],
                        rotateY: [0, 5, 0],
                        rotateX: [0, 2, 0]
                      }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="relative text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10rem] filter drop-shadow-2xl"
                    >
                      {heroSlides[currentSlide].image}
                    </motion.div>
                  </motion.div>
                </AnimatePresence>

                {/* Enhanced Dynamic Floating Elements */}
                <AnimatePresence>
                  {heroSlides[currentSlide].floatingElements.map((element, index) => (
                    <motion.div
                      key={`${currentSlide}-float-${index}`}
                      custom={index}
                      variants={floatingVariants}
                      initial={{
                        opacity: 0,
                        scale: 0.3,
                        rotate: -180
                      }}
                      animate={["animate", {
                        opacity: 1,
                        scale: 1,
                        rotate: 0,
                        transition: {
                          delay: 0.8 + index * 0.2,
                          duration: 1
                        }
                      }]}
                      exit={{
                        opacity: 0,
                        scale: 0.3,
                        rotate: 180,
                        transition: { duration: 0.5 }
                      }}
                      className={`absolute text-2xl md:text-3xl lg:text-4xl ${
                        index === 0 ? 'top-5 right-5 md:top-10 md:right-10' :
                        index === 1 ? 'bottom-10 left-5 md:bottom-20 md:left-10' :
                        'top-1/2 left-0'
                      }`}
                    >
                      <motion.div
                        whileHover={{
                          scale: 1.3,
                          rotate: 15,
                          y: -10
                        }}
                        className="bg-white/25 backdrop-blur-md rounded-full p-2 md:p-3 lg:p-4 border border-white/40 shadow-2xl cursor-pointer"
                      >
                        {element}
                      </motion.div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Enhanced Slide Indicators */}
      <div className="absolute bottom-16 md:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 md:space-x-4 z-20">
        {heroSlides.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => setCurrentSlide(index)}
            whileHover={{ scale: 1.3, y: -3 }}
            whileTap={{ scale: 0.9 }}
            className={`relative transition-all duration-700 ${
              index === currentSlide 
                ? 'w-8 h-3 md:w-10 md:h-4 bg-white rounded-full shadow-2xl' 
                : 'w-3 h-3 md:w-4 md:h-4 bg-white/60 hover:bg-white/80 rounded-full shadow-xl'
            }`}
          >
            {index === currentSlide && (
              <motion.div
                layoutId="activeIndicator"
                className="absolute inset-0 bg-white rounded-full shadow-2xl"
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 30,
                  duration: 0.6
                }}
              />
            )}
            <motion.div
              animate={index === currentSlide ? {
                boxShadow: [
                  "0 0 0 0 rgba(255,255,255,0.7)",
                  "0 0 0 10px rgba(255,255,255,0)",
                  "0 0 0 0 rgba(255,255,255,0)"
                ]
              } : {}}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full"
            />
          </motion.button>
        ))}
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-16 md:bottom-8 right-4 md:right-8 text-white/90 flex flex-col items-center group cursor-pointer"
      >
        <motion.span 
          className="text-xs md:text-sm mb-2 md:mb-3 font-medium"
          whileHover={{ scale: 1.1, y: -2 }}
        >
          Scroll
        </motion.span>
        <motion.div
          whileHover={{
            scale: 1.3,
            y: 8,
            boxShadow: "0 15px 30px rgba(255,255,255,0.3)"
          }}
          className="bg-white/25 backdrop-blur-md rounded-full p-2 md:p-3 border border-white/40 shadow-2xl"
        >
          <motion.svg 
            animate={{ y: [0, 3, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-4 h-4 md:w-6 md:h-6" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </motion.svg>
        </motion.div>
      </motion.div>

      {/* Enhanced Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 md:h-2 bg-white/20 z-20 backdrop-blur-sm">
        <motion.div
          key={`progress-${currentSlide}`}
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{
            duration: 6,
            ease: "linear"
          }}
          className="h-full bg-gradient-to-r from-white via-white/90 to-white shadow-lg"
        />
      </div>

      {/* Enhanced Navigation Arrows */}
      <motion.button
        onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
        whileHover={{
          scale: 1.15,
          x: -8,
          boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
        }}
        whileTap={{ scale: 0.9 }}
        className="absolute left-2 md:left-8 top-1/2 transform -translate-y-1/2 bg-white/25 backdrop-blur-md text-white p-2 md:p-4 rounded-full border border-white/40 hover:bg-white/35 transition-all duration-500 z-20 shadow-2xl"
      >
        <motion.svg 
          whileHover={{ x: -2 }}
          className="w-5 h-5 md:w-7 md:h-7" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
        </motion.svg>
      </motion.button>

      <motion.button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
        whileHover={{
          scale: 1.15,
          x: 8,
          boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
        }}
        whileTap={{ scale: 0.9 }}
        className="absolute right-2 md:right-8 top-1/2 transform -translate-y-1/2 bg-white/25 backdrop-blur-md text-white p-2 md:p-4 rounded-full border border-white/40 hover:bg-white/35 transition-all duration-500 z-20 shadow-2xl"
      >
        <motion.svg 
          whileHover={{ x: 2 }}
          className="w-5 h-5 md:w-7 md:h-7" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
        </motion.svg>
      </motion.button>
    </section>
  );
};

export default Hero;

