import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Features = () => {
    const { t, i18n } = useTranslation();
    const isRTL = i18n.language === 'ar';
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1
    });

    const features = [
        {
            key: 'solutions',
            image: '/images/warehouse_facility_1769140167617.png',
            number: '01',
            gradient: 'from-yellow-500 to-yellow-600',
            link: '/features/specialized-solutions'
        },
        {
            key: 'network',
            image: '/images/customs_clearance_1769140245442.png',
            number: '02',
            gradient: 'from-blue-500 to-blue-600',
            link: '/features/local-coverage'
        },
        {
            key: 'support',
            image: '/images/warehouse_facility_1769140167617.png',
            number: '03',
            gradient: 'from-yellow-600 to-secondary-500',
            link: '/features/customer-support'
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const itemVariants = {
        hidden: { y: 50, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.6 }
        }
    };

    return (
        <section id="features" className="section-padding bg-white dark:bg-dark-900 relative overflow-hidden transition-colors duration-300">
            {/* Background Pattern */}
            <div className="absolute inset-0 luxury-pattern-dark opacity-50" />

            {/* Decorative Elements */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.1, 0.2, 0.1]
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute top-20 right-20 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"
            />

            <div className="container-custom relative z-10">
                {/* Section Header */}
                <motion.div
                    ref={ref}
                    initial={{ y: 50, opacity: 0 }}
                    animate={inView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
                    <p className="text-yellow-600 dark:text-yellow-400 font-semibold mb-4 uppercase tracking-wider">
                        {t('features.subtitle')}
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-dark-900 dark:text-white">
                        {t('features.title')}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 text-lg">
                        {t('features.description')}
                    </p>
                </motion.div>

                {/* Features Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    className="grid md:grid-cols-3 gap-8"
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.key}
                            variants={itemVariants}
                            whileHover={{ y: -15, scale: 1.03 }}
                            className="relative group"
                        >
                            {/* Background Number */}
                            <div className="absolute -top-8 -right-8 rtl:-right-auto rtl:-left-8 text-[200px] font-bold text-yellow-500/5 dark:text-yellow-400/10 leading-none select-none pointer-events-none">
                                {feature.number}
                            </div>

                            <div className="card-luxury dark:bg-gradient-to-br dark:from-dark-800 dark:to-dark-900 relative overflow-hidden border-2 border-transparent hover:border-yellow-500/50 transition-all duration-300 h-full">
                                {/* Feature Image */}
                                <div className="relative h-64 -mx-6 -mt-6 mb-6 overflow-hidden rounded-t-xl">
                                    <img
                                        src={feature.image}
                                        alt={t(`features.${feature.key}.title`)}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    {/* Gold Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-dark-900/40 to-transparent" />

                                    {/* Number Badge on Image */}
                                    <div className="absolute top-4 right-4 rtl:right-auto rtl:left-4 w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-2xl">
                                        {feature.number}
                                    </div>
                                </div>

                                {/* Title */}
                                <h3 className="text-2xl font-bold mb-4 text-dark-900 dark:text-white group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">
                                    {t(`features.${feature.key}.title`)}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                                    {t(`features.${feature.key}.description`)}
                                </p>

                                {/* CTA Link */}
                                <Link
                                    to={feature.link}
                                    className="inline-flex items-center space-x-2 rtl:space-x-reverse text-yellow-600 dark:text-yellow-400 font-semibold group-hover:space-x-3 rtl:group-hover:space-x-reverse transition-all"
                                >
                                    <span>{t('features.cta')}</span>
                                    <svg className="w-5 h-5 group-hover:translate-x-2 rtl:group-hover:-translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </Link>

                                {/* Hover Effect - Gold Line */}
                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left rtl:origin-right gold-glow" />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Additional Info Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ delay: 0.8 }}
                    className="mt-16 text-center"
                >
                    <div className="glass-gold p-8 rounded-2xl max-w-4xl mx-auto">
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <motion.div
                                    className="text-5xl font-bold text-gradient-gold mb-2"
                                    initial={{ scale: 0 }}
                                    animate={inView ? { scale: 1 } : { scale: 0 }}
                                    transition={{ delay: 1, type: "spring" }}
                                >
                                    24/7
                                </motion.div>
                                <p className="text-gray-700 dark:text-gray-300 font-semibold">{isRTL ? 'دعم متاح 24/7' : 'Support Available 24/7'}</p>
                            </div>
                            <div className="text-center">
                                <motion.div
                                    className="text-5xl font-bold text-gradient-gold mb-2"
                                    initial={{ scale: 0 }}
                                    animate={inView ? { scale: 1 } : { scale: 0 }}
                                    transition={{ delay: 1.1, type: "spring" }}
                                >
                                    100%
                                </motion.div>
                                <p className="text-gray-700 dark:text-gray-300 font-semibold">{isRTL ? 'رضا العملاء' : 'Customer Satisfaction'}</p>
                            </div>
                            <div className="text-center">
                                <motion.div
                                    className="text-5xl font-bold text-gradient-gold mb-2"
                                    initial={{ scale: 0 }}
                                    animate={inView ? { scale: 1 } : { scale: 0 }}
                                    transition={{ delay: 1.2, type: "spring" }}
                                >
                                    100%
                                </motion.div>
                                <p className="text-gray-700 dark:text-gray-300 font-semibold">{isRTL ? 'تغطية شاملة' : 'Nationwide Coverage'}</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Features;
