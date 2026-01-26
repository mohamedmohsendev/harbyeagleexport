import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Services = () => {
    const { t } = useTranslation();
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1
    });

    const services = [
        {
            id: 'air-freight',
            key: 'airFreight',
            image: '/images/air_freight_luxury_1769207341867.png',
            number: '01'
        },
        {
            id: 'road-freight',
            key: 'roadFreight',
            image: '/images/road_freight_luxury_1769207369291.png',
            number: '02'
        },
        {
            id: 'ocean-freight',
            key: 'oceanFreight',
            image: '/images/ocean_freight_luxury_1769207355473.png',
            number: '03'
        },
        {
            id: 'export',
            key: 'railFreight',
            image: '/images/export_services_luxury_1769207384227.png',
            number: '04'
        },
        {
            id: 'customs-clearance',
            key: 'customsClearance',
            image: '/images/customs_clearance_luxury_1769207398395.png',
            number: '05'
        },
        {
            id: 'domestic-transport',
            key: 'domesticTransport',
            image: '/images/domestic_transport_luxury_1769207411523.png',
            number: '06'
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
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
        <section id="services" className="section-padding bg-white dark:bg-dark-900 transition-colors duration-300">
            <div className="container-custom">
                {/* Section Header */}
                <motion.div
                    ref={ref}
                    initial={{ y: 50, opacity: 0 }}
                    animate={inView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
                    <p className="text-yellow-600 dark:text-yellow-400 font-semibold mb-4 uppercase tracking-wider">
                        {t('services.subtitle')}
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-dark-900 dark:text-white">
                        {t('services.title')}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 text-lg">
                        {t('services.description')}
                    </p>
                </motion.div>

                {/* Services Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            variants={itemVariants}
                        >
                            <Link to={`/services/${service.id}`}>
                                <motion.div
                                    whileHover={{ y: -10, scale: 1.02 }}
                                    className="card-luxury dark:bg-gradient-to-br dark:from-dark-800 dark:to-dark-900 group cursor-pointer relative overflow-hidden border-2 border-transparent hover:border-yellow-500/50 transition-all duration-300 h-full"
                                >
                                    {/* Number Badge */}
                                    <div className="absolute top-4 right-4 rtl:right-auto rtl:left-4 w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center text-yellow-600 dark:text-yellow-400 font-bold text-lg group-hover:bg-yellow-500 group-hover:text-white dark:group-hover:bg-yellow-600 transition-colors">
                                        {service.number}
                                    </div>

                                    {/* Luxury Service Image */}
                                    <div className="mb-6 flex justify-center">
                                        <motion.img
                                            src={service.image}
                                            alt={t(`services.${service.key}.title`)}
                                            className="w-48 h-48 object-contain group-hover:scale-110 transition-transform duration-500"
                                            whileHover={{ rotate: [0, -5, 5, -5, 0] }}
                                            transition={{ duration: 0.5 }}
                                        />
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-2xl font-bold mb-3 text-dark-900 dark:text-white group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">
                                        {t(`services.${service.key}.title`)}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                                        {t(`services.${service.key}.description`)}
                                    </p>

                                    {/* CTA */}
                                    <div className="flex items-center space-x-2 rtl:space-x-reverse text-yellow-600 dark:text-yellow-400 font-semibold group-hover:space-x-3 rtl:group-hover:space-x-reverse transition-all">
                                        <span>{t(`services.${service.key}.cta`)}</span>
                                        <svg className="w-5 h-5 group-hover:translate-x-2 rtl:group-hover:-translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>

                                    {/* Hover Effect - Gold Line */}
                                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left rtl:origin-right gold-glow" />
                                </motion.div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Services;
