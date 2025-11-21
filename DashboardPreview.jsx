import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { motion } from 'framer-motion';

const productivityData = [
    { time: '9 AM', score: 65 },
    { time: '10 AM', score: 85 },
    { time: '11 AM', score: 92 },
    { time: '12 PM', score: 88 },
    { time: '1 PM', score: 45 },
    { time: '2 PM', score: 75 },
    { time: '3 PM', score: 89 },
    { time: '4 PM', score: 95 },
    { time: '5 PM', score: 82 },
];

const appUsageData = [
    { name: 'VS Code', value: 45, color: '#3b82f6' },
    { name: 'Chrome', value: 30, color: '#10b981' },
    { name: 'Slack', value: 15, color: '#8b5cf6' },
    { name: 'Zoom', value: 10, color: '#f59e0b' },
];

const DashboardPreview = () => {
    return (
        <section className="py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 overflow-hidden relative">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] opacity-20" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <motion.span
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="inline-block text-sm font-semibold text-primary-600 dark:text-primary-400 tracking-wide uppercase mb-4 px-4 py-1.5 rounded-full bg-primary-50 dark:bg-primary-950/30 border border-primary-100 dark:border-primary-900/50"
                            >
                                Analytics Dashboard
                            </motion.span>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
                                Insights That Drive <br />
                                <span className="gradient-text">Better Decisions</span>
                            </h2>
                            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-10 leading-relaxed">
                                Visualize your team's performance with intuitive dashboards. Track productivity trends, application usage, and attendance patterns in one place.
                            </p>

                            <div className="space-y-6">
                                {[
                                    { title: 'Activity Timeline', desc: 'See exactly when your team is most active.', icon: '📊' },
                                    { title: 'App & URL Tracking', desc: 'Identify distractions and optimize workflows.', icon: '🔍' },
                                    { title: 'Idle Time Alerts', desc: 'Get notified about unusual inactivity periods.', icon: '🔔' }
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.3 + i * 0.1 }}
                                        className="flex gap-5 group"
                                    >
                                        <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-950/50 dark:to-primary-900/50 border border-primary-200/50 dark:border-primary-800/50 flex items-center justify-center text-2xl font-bold shadow-lg shadow-primary-500/10 group-hover:scale-110 group-hover:shadow-glow transition-all duration-300 shrink-0">
                                            {item.icon}
                                        </div>
                                        <div className="flex-1 pt-1">
                                            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                                {item.title}
                                            </h4>
                                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    <div className="lg:w-1/2 w-full">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative glass-strong rounded-3xl shadow-2xl dark:shadow-gray-900/50 border border-gray-200/50 dark:border-gray-800/50 p-6 lg:p-8 overflow-hidden group"
                        >
                            {/* Glow effect */}
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-600/0 to-secondary-600/0 group-hover:from-primary-600/10 group-hover:to-secondary-600/10 rounded-3xl blur-xl transition-all duration-500 opacity-0 group-hover:opacity-100 -z-10" />
                            
                            <div className="mb-10">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Productivity Trend</h3>
                                    <motion.span
                                        initial={{ scale: 0.9, opacity: 0 }}
                                        whileInView={{ scale: 1, opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.3 }}
                                        className="text-sm text-green-600 dark:text-green-400 font-semibold bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 px-3 py-1.5 rounded-full border border-green-200/50 dark:border-green-800/50 shadow-sm"
                                    >
                                        +12% vs last week
                                    </motion.span>
                                </div>
                                <div className="h-72 w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={productivityData}>
                                            <defs>
                                                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                                                    <stop offset="50%" stopColor="#3b82f6" stopOpacity={0.2} />
                                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" strokeOpacity={0.5} />
                                            <XAxis 
                                                dataKey="time" 
                                                axisLine={false} 
                                                tickLine={false} 
                                                tick={{ fontSize: 12, fill: '#6b7280' }} 
                                            />
                                            <YAxis 
                                                axisLine={false} 
                                                tickLine={false} 
                                                tick={{ fontSize: 12, fill: '#6b7280' }} 
                                            />
                                            <Tooltip
                                                contentStyle={{ 
                                                    borderRadius: '12px', 
                                                    border: '1px solid #e5e7eb',
                                                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                                    backdropFilter: 'blur(10px)',
                                                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' 
                                                }}
                                            />
                                            <Area 
                                                type="monotone" 
                                                dataKey="score" 
                                                stroke="#3b82f6" 
                                                strokeWidth={3} 
                                                fillOpacity={1} 
                                                fill="url(#colorScore)" 
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            <div className="border-t border-gray-200/50 dark:border-gray-800/50 pt-8">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Top Applications</h3>
                                <div className="space-y-5">
                                    {appUsageData.map((app, index) => (
                                        <motion.div
                                            key={app.name}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.6 + index * 0.1 }}
                                            className="group"
                                        >
                                            <div className="flex justify-between text-sm mb-2">
                                                <span className="font-semibold text-gray-700 dark:text-gray-300">{app.name}</span>
                                                <span className="text-gray-600 dark:text-gray-400 font-medium">{app.value}%</span>
                                            </div>
                                            <div className="h-2.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden shadow-inner">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${app.value}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1.2, delay: 0.7 + index * 0.1, ease: "easeOut" }}
                                                    className="h-full rounded-full shadow-sm relative overflow-hidden"
                                                    style={{ backgroundColor: app.color }}
                                                >
                                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                                                </motion.div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DashboardPreview;
