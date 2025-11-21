import React from 'react';
import { Clock, Twitter, Linkedin, Facebook, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
    const socialLinks = [
        { icon: Twitter, href: '#', label: 'Twitter' },
        { icon: Linkedin, href: '#', label: 'LinkedIn' },
        { icon: Facebook, href: '#', label: 'Facebook' },
        { icon: Instagram, href: '#', label: 'Instagram' },
    ];

    const footerLinks = {
        Product: ['Features', 'Integrations', 'Pricing', 'Download Agent', 'Changelog'],
        Resources: ['Blog', 'Case Studies', 'Help Center', 'API Documentation', 'Community'],
        Company: ['About Us', 'Careers', 'Contact', 'Privacy Policy', 'Terms of Service'],
    };

    return (
        <footer className="relative bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white pt-20 pb-8 overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px] opacity-20" />
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
                    {/* Brand Section */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="bg-gradient-to-br from-primary-600 to-primary-700 p-2.5 rounded-xl shadow-lg shadow-primary-500/30">
                                <Clock className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                                Worktrackr
                            </span>
                        </div>
                        <p className="text-gray-400 dark:text-gray-500 mb-8 leading-relaxed text-sm">
                            Empowering organizations with real-time productivity insights and workforce analytics. Build a better workplace with Worktrackr.
                        </p>
                        <div className="flex space-x-3">
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={index}
                                    href={social.href}
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-10 h-10 rounded-xl bg-gray-800/50 hover:bg-primary-600/20 border border-gray-700/50 hover:border-primary-500/50 text-gray-400 hover:text-primary-400 flex items-center justify-center transition-all duration-300 group"
                                    aria-label={social.label}
                                >
                                    <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Footer Links */}
                    {Object.entries(footerLinks).map(([title, links], colIndex) => (
                        <div key={title}>
                            <h4 className="text-base font-bold mb-6 text-white">{title}</h4>
                            <ul className="space-y-3.5">
                                {links.map((link, index) => (
                                    <li key={index}>
                                        <a
                                            href="#"
                                            className="text-sm text-gray-400 hover:text-primary-400 transition-colors duration-200 inline-block hover:translate-x-1 transform"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="border-t border-gray-800/50 pt-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-gray-500">
                            &copy; {new Date().getFullYear()} Worktrackr. All rights reserved.
                        </p>
                        <div className="flex items-center gap-6 text-sm text-gray-500">
                            <a href="#" className="hover:text-primary-400 transition-colors">
                                Privacy
                            </a>
                            <a href="#" className="hover:text-primary-400 transition-colors">
                                Terms
                            </a>
                            <a href="#" className="hover:text-primary-400 transition-colors">
                                Cookies
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
