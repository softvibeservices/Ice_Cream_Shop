// src\components\Contact.jsx




import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 3000);
        setFormData({ name: '', email: '', phone: '', message: '' });
    };

    const contactInfo = [
        {
            icon: "📍",
            title: "Visit Our Shop",
            info: "Shop No. 15, Main Market",
            subInfo: "Kutch-Gandhidham, Gujarat"
        },
        {
            icon: "📞",
            title: "Call Aman",
            info: "+91 98765 43210",
            subInfo: "Mon-Sun: 8 AM - 9 PM"
        },
        {
            icon: "✉️",
            title: "Email Us",
            info: "amansales.icecream@gmail.com",
            subInfo: "Quick Response Guaranteed"
        },
        {
            icon: "🚚",
            title: "Delivery Area",
            info: "Kutch-Gandhidham Region",
            subInfo: "Free delivery on bulk orders"
        }
    ];

    const socialLinks = [
        { icon: "📘", name: "Facebook", color: "from-blue-500 to-blue-600" },
        { icon: "📷", name: "Instagram", color: "from-pink-500 to-purple-600" },
        { icon: "📱", name: "WhatsApp", color: "from-green-500 to-green-600" },
        { icon: "📞", name: "Call Direct", color: "from-orange-500 to-red-500" }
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
        <section id="contact" className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-white py-20">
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
                            📞 Get In Touch
                        </span>
                    </motion.div>

                    <motion.h2
                        variants={itemVariants}
                        className="text-5xl md:text-6xl font-bold text-gray-800 mb-6"
                    >
                        Contact{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500">
                            Aman Sales
                        </span>
                    </motion.h2>

                    <motion.p
                        variants={itemVariants}
                        className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
                    >
                        Need bulk ice cream orders? Planning a party? Want to become a retailer? Let's connect!
                    </motion.p>
                </motion.div>

                {/* Contact Info Cards */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
                >
                    {contactInfo.map((info, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover={{ scale: 1.05, y: -5 }}
                            className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 group"
                        >
                            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                                {info.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">{info.title}</h3>
                            <p className="text-gray-700 font-semibold mb-1">{info.info}</p>
                            <p className="text-gray-500 text-sm">{info.subInfo}</p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Main Contact Section */}
                <div className="grid lg:grid-cols-2 gap-12 mb-20">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-3xl shadow-2xl p-8 lg:p-10"
                    >
                        <div className="mb-8">
                            <h3 className="text-3xl font-bold text-gray-800 mb-4">Send us a Message</h3>
                            <p className="text-gray-600">Tell us about your ice cream needs - bulk orders, party requirements, or business inquiries!</p>
                        </div>

                        {isSubmitted && (
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-6"
                            >
                                ✅ Thank you! Your message has been sent successfully! We'll contact you soon.
                            </motion.div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                                        placeholder="Your full name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Phone *</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                                        placeholder="+91 98765 43210"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-700 font-semibold mb-2">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                                    placeholder="your.email@example.com"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-semibold mb-2">Message *</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    required
                                    rows="5"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none"
                                    placeholder="Tell us about your requirements - bulk quantity, party orders, product inquiries, etc."
                                ></textarea>
                            </div>
                            <motion.button
                                type="submit"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all duration-300"
                            >
                                Send Message 📨
                            </motion.button>
                        </form>
                    </motion.div>

                    {/* Right Side Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        {/* Quick Actions */}
                        <div className="bg-white rounded-3xl shadow-2xl p-8">
                            <h3 className="text-2xl font-bold text-gray-800 mb-6">Quick Actions</h3>
                            <div className="space-y-4">
                                <motion.button
                                    whileHover={{ scale: 1.02, x: 5 }}
                                    className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-xl font-semibold text-left flex items-center justify-between hover:shadow-lg transition-all duration-300"
                                >
                                    <span>📞 Call for Bulk Orders</span>
                                    <span>→</span>
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.02, x: 5 }}
                                    className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-xl font-semibold text-left flex items-center justify-between hover:shadow-lg transition-all duration-300"
                                >
                                    <span>🍦 Check Product Catalog</span>
                                    <span>→</span>
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.02, x: 5 }}
                                    className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-xl font-semibold text-left flex items-center justify-between hover:shadow-lg transition-all duration-300"
                                >
                                    <span>🎉 Party Order Inquiry</span>
                                    <span>→</span>
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.02, x: 5 }}
                                    className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 rounded-xl font-semibold text-left flex items-center justify-between hover:shadow-lg transition-all duration-300"
                                >
                                    <span>🏪 Become a Retailer</span>
                                    <span>→</span>
                                </motion.button>
                            </div>
                        </div>

                        {/* Business Hours & Info */}
                        <div className="bg-white rounded-3xl shadow-2xl p-8">
                            <h3 className="text-2xl font-bold text-gray-800 mb-6">Business Hours</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Monday - Saturday</span>
                                    <span className="font-semibold text-gray-800">8:00 AM - 9:00 PM</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Sunday</span>
                                    <span className="font-semibold text-gray-800">9:00 AM - 8:00 PM</span>
                                </div>
                                <hr className="my-4" />
                                <div className="text-center">
                                    <p className="text-sm text-gray-600 mb-2">🚚 Free Delivery on Bulk Orders</p>
                                    <p className="text-sm text-gray-600">❄️ Cold Chain Maintained</p>
                                </div>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="bg-white rounded-3xl shadow-2xl p-8">
                            <h3 className="text-2xl font-bold text-gray-800 mb-6">Connect With Us</h3>
                            <div className="grid grid-cols-2 gap-4">
                                {socialLinks.map((social, index) => (
                                    <motion.button
                                        key={index}
                                        whileHover={{ scale: 1.05, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        className={`bg-gradient-to-r ${social.color} text-white p-4 rounded-xl font-semibold text-center hover:shadow-lg transition-all duration-300`}
                                    >
                                        <div className="text-2xl mb-1">{social.icon}</div>
                                        <div className="text-sm">{social.name}</div>
                                    </motion.button>
                                ))}
                                                        </div>
                        </div>

                        {/* Special Services */}
                        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl shadow-2xl p-8 text-white">
                            <h3 className="text-2xl font-bold mb-6">🍦 Special Services</h3>
                            <div className="space-y-4">
                                <div className="flex items-center space-x-3">
                                    <span className="text-2xl">🎂</span>
                                    <div>
                                        <p className="font-semibold">Custom Ice Cream Cakes</p>
                                        <p className="text-sm opacity-90">Perfect for birthdays & celebrations</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <span className="text-2xl">📦</span>
                                    <div>
                                        <p className="font-semibold">Bulk Wholesale Orders</p>
                                        <p className="text-sm opacity-90">Special rates for retailers</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <span className="text-2xl">🎉</span>
                                    <div>
                                        <p className="font-semibold">Event Catering</p>
                                        <p className="text-sm opacity-90">Weddings, parties & corporate events</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <span className="text-2xl">🥛</span>
                                    <div>
                                        <p className="font-semibold">Fresh Dairy Products</p>
                                        <p className="text-sm opacity-90">Shreekhand, milk products & more</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Location Map Placeholder */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-3xl shadow-2xl p-8 mb-12"
                >
                    <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">Find Us in Kutch-Gandhidham</h3>
                    <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-12 text-center">
                        <div className="text-6xl mb-4">🗺️</div>
                        <h4 className="text-2xl font-bold text-gray-800 mb-2">Our Location</h4>
                        <p className="text-gray-600 mb-4">Shop No. 15, Main Market, Kutch-Gandhidham, Gujarat</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-blue-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-600 transition-all duration-300"
                            >
                                📍 Get Directions
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="border-2 border-blue-500 text-blue-500 px-6 py-3 rounded-full font-semibold hover:bg-blue-500 hover:text-white transition-all duration-300"
                            >
                                📞 Call for Directions
                            </motion.button>
                        </div>
                    </div>
                </motion.div>

                {/* Final CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl p-8 lg:p-12 text-white">
                        <h3 className="text-3xl lg:text-4xl font-bold mb-4">Ready to Order?</h3>
                        <p className="text-xl mb-8 opacity-90">
                            Contact Aman Sales today for the finest ice creams and dairy products in Kutch-Gandhidham!
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <motion.a
                                href="tel:+919876543210"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300 inline-block"
                            >
                                📞 Call Now: +91 98765 43210
                            </motion.a>
                            <motion.a
                                href="https://wa.me/919876543210"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300 inline-block"
                            >
                                💬 WhatsApp Us
                            </motion.a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;

