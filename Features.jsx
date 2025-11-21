import React from 'react';
import { motion } from 'framer-motion';
import {
    Monitor,
    Activity,
    Camera,
    Wifi,
    Clock,
    UserCheck,
    BarChart3,
    Shield
} from 'lucide-react';

const features = [
    {
        icon: Monitor,
        title: 'Real-time Monitoring',
        description: 'Track employee activities in real-time with live screen views and instant updates.'
    },
    {
        icon: Activity,
        title: 'Productivity Analytics',
        description: 'Get detailed insights into productive vs. unproductive time with smart categorization.'
    },
    {
        icon: Camera,
        title: 'Screenshot Capture',
        description: 'Automated screenshots at random intervals to ensure transparency and accountability.'
    },
    {
        icon: Clock,
        title: 'Smart Attendance',
        description: 'Automatic login/logout detection with precise work hour tracking.'
    },
    {
        icon: BarChart3,
        title: 'Detailed Reports',
        description: 'Comprehensive daily, weekly, and monthly reports exported in multiple formats.'
    },
    {
        icon: Shield,
        title: 'Enterprise Security',
        description: 'Bank-grade security with JWT authentication and role-based access control.'
    }
];

const Features = () => {
    return (
        <section id="features" className="py-24 bg-gradient-to-b from-white via-gray-50/30 to-white dark:from-gray-950 dark:via-gray-900/30 dark:to-gray-950 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] opacity-30" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto mb-20"
                >
                    <motion.span
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-block text-sm font-semibold text-primary-600 dark:text-primary-400 tracking-wide uppercase mb-4 px-4 py-1.5 rounded-full bg-primary-50 dark:bg-primary-950/30 border border-primary-100 dark:border-primary-900/50"
                    >
                        Key Features
                    </motion.span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
                        Everything You Need to{' '}
                        <span className="gradient-text">Manage Remote Teams</span>
                    </h2>
                    <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                        Powerful tools to boost productivity, streamline operations, and foster a transparent work culture.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -8 }}
                            className="group relative p-8 rounded-3xl bg-white dark:bg-gray-900/50 border border-gray-200/50 dark:border-gray-800/50 hover:border-primary-300/50 dark:hover:border-primary-700/50 card-hover overflow-hidden"
                        >
                            {/* Gradient overlay on hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-primary-50/0 via-primary-50/0 to-secondary-50/0 group-hover:from-primary-50/50 group-hover:via-primary-50/30 group-hover:to-secondary-50/50 dark:group-hover:from-primary-950/20 dark:group-hover:via-primary-950/10 dark:group-hover:to-secondary-950/20 transition-all duration-500 rounded-3xl" />
                            
                            {/* Glow effect */}
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-600/0 to-secondary-600/0 group-hover:from-primary-600/10 group-hover:to-secondary-600/10 rounded-3xl blur-xl transition-all duration-500 opacity-0 group-hover:opacity-100 -z-10" />
                            
                            <div className="relative z-10">
                                <motion.div
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-950/50 dark:to-primary-900/50 border border-primary-200/50 dark:border-primary-800/50 text-primary-600 dark:text-primary-400 flex items-center justify-center mb-6 group-hover:from-primary-600 group-hover:to-primary-700 group-hover:text-white transition-all duration-300 shadow-lg shadow-primary-500/10 group-hover:shadow-glow"
                                >
                                    <feature.icon className="w-8 h-8" />
                                </motion.div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
