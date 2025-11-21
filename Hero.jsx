import React from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/Button';

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-gradient-to-b from-white via-gray-50/50 to-white dark:from-gray-950 dark:via-gray-900/50 dark:to-gray-950">
            {/* Advanced Background Elements */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-[1200px] h-[1200px] bg-gradient-radial from-primary-400/40 via-primary-300/20 to-transparent rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1
                    }}
                    className="absolute top-0 right-0 w-[900px] h-[900px] bg-gradient-radial from-secondary-400/30 via-secondary-300/15 to-transparent rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        x: [0, 100, 0],
                        y: [0, -50, 0],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-radial from-primary-500/20 to-transparent rounded-full blur-3xl"
                />
                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-40" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-4xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <motion.span
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-950/30 dark:to-secondary-950/30 text-primary-700 dark:text-primary-400 text-sm font-semibold mb-8 border border-primary-200/50 dark:border-primary-800/50 shadow-sm backdrop-blur-sm"
                        >
                            <motion.span
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="flex h-2 w-2 rounded-full bg-primary-600 mr-2.5 shadow-sm shadow-primary-500/50"
                            />
                            #1 Rated Employee Monitoring Software
                        </motion.span>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-8 leading-[1.1]">
                            Transform Your Workforce <br />
                            <span className="gradient-text">
                                Productivity
                            </span>{' '}
                            <span className="text-gray-900 dark:text-white">with Worktrackr</span>
                        </h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed font-light"
                        >
                            The all-in-one platform for real-time employee monitoring, productivity analytics, and automated attendance tracking.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
                        >
                            <Button size="lg" className="w-full sm:w-auto h-14 px-10 text-lg btn-glow shadow-glow hover:shadow-glow-lg group">
                                Request Demo 
                                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                            <Button variant="secondary" size="lg" className="w-full sm:w-auto h-14 px-10 text-lg group border-2 hover:border-primary-300 dark:hover:border-primary-700">
                                <Play className="mr-2 w-5 h-5 fill-current group-hover:fill-primary-600 dark:group-hover:fill-primary-400 transition-all group-hover:scale-110" /> 
                                Watch Video
                            </Button>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="flex flex-wrap items-center justify-center gap-6 md:gap-8 text-sm md:text-base text-gray-600 dark:text-gray-400"
                        >
                            {[
                                { icon: CheckCircle2, text: '14-Day Free Trial' },
                                { icon: CheckCircle2, text: 'No Credit Card Required' },
                                { icon: CheckCircle2, text: 'Cancel Anytime' }
                            ].map((item, index) => (
                                <motion.span
                                    key={index}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.6 + index * 0.1 }}
                                    className="flex items-center gap-2 group"
                                >
                                    <item.icon className="w-5 h-5 text-green-500 group-hover:scale-110 transition-transform" />
                                    <span className="font-medium">{item.text}</span>
                                </motion.span>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>

                {/* Dashboard Preview Mockup */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="relative mx-auto max-w-6xl"
                >
                    <div className="relative rounded-3xl border border-gray-200/50 dark:border-gray-800/50 glass-strong shadow-2xl dark:shadow-gray-900/50 overflow-hidden group">
                        {/* Glow effect on hover */}
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10" />
                        
                        <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-gray-50 to-gray-100/50 dark:from-gray-900 dark:to-gray-800/50 border-b border-gray-200/50 dark:border-gray-800/50 flex items-center px-6 space-x-2">
                            <div className="w-3 h-3 rounded-full bg-red-400 shadow-sm" />
                            <div className="w-3 h-3 rounded-full bg-yellow-400 shadow-sm" />
                            <div className="w-3 h-3 rounded-full bg-green-400 shadow-sm" />
                            <div className="flex-1" />
                            <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded-full" />
                        </div>
                        <div className="pt-12 aspect-[16/9] bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 relative group cursor-pointer overflow-hidden">
                            {/* Animated grid background */}
                            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:20px_20px] opacity-50" />
                            
                            {/* Placeholder for Dashboard Image */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.div
                                    animate={{ opacity: [0.5, 1, 0.5] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="text-center"
                                >
                                    <p className="text-gray-400 dark:text-gray-500 font-semibold text-lg">Interactive Dashboard Preview</p>
                                    <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">Hover to interact</p>
                                </motion.div>
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Floating Elements */}
                    <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -right-12 top-20 glass-strong p-5 rounded-2xl shadow-soft-lg border border-gray-200/50 dark:border-gray-800/50 hidden lg:block backdrop-blur-xl"
                    >
                        <div className="flex items-center gap-3 mb-3">
                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-green-500/30"
                            >
                                98%
                            </motion.div>
                            <div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Productivity</p>
                                <p className="font-bold text-gray-900 dark:text-white text-sm">All Time High</p>
                            </div>
                        </div>
                        <div className="h-2 w-36 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: '98%' }}
                                transition={{ duration: 1.5, delay: 0.5 }}
                                className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full shadow-sm"
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, 15, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute -left-12 bottom-20 glass-strong p-5 rounded-2xl shadow-soft-lg border border-gray-200/50 dark:border-gray-800/50 hidden lg:block backdrop-blur-xl"
                    >
                        <div className="flex items-center gap-3">
                            <div className="flex -space-x-2">
                                {[1, 2, 3].map(i => (
                                    <motion.div
                                        key={i}
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ delay: 0.8 + i * 0.1 }}
                                        className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 border-2 border-white dark:border-gray-900 shadow-md"
                                    />
                                ))}
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 dark:text-white text-sm">Team Active</p>
                                <p className="text-xs text-green-600 dark:text-green-400 flex items-center font-medium">
                                    <motion.span
                                        animate={{ opacity: [1, 0.5, 1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="w-2 h-2 rounded-full bg-green-500 mr-1.5 shadow-sm"
                                    />
                                    Online Now
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
