import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageHeader from '../components/shared/PageHeader';

const OurServicesPage = () => {
    const { t } = useTranslation();

    const services = [
        {
            id: 'air-freight',
            key: 'airFreight',
            image: '/images/air_freight_luxury_1769207341867.png',
            icon: '✈️'
        },
        {
            id: 'road-freight',
            key: 'roadFreight',
            image: '/images/road_freight_luxury_1769207369291.png',
            icon: '🚛'
        },
        {
            id: 'ocean-freight',
            key: 'oceanFreight',
            image: '/images/ocean_freight_luxury_1769207355473.png',
            icon: '🚢'
        },
        {
            id: 'export',
            key: 'railFreight',
            image: '/images/export_services_luxury_1769207384227.png',
            icon: '📦'
        },
        {
            id: 'customs-clearance',
            key: 'customsClearance',
            image: '/images/customs_clearance_luxury_1769207398395.png',
            icon: '📋'
        },
        {
            id: 'domestic-transport',
            key: 'domesticTransport',
            image: '/images/domestic_transport_luxury_1769207411523.png',
            icon: '🚚'
        }
    ];

    return (
        <div className="min-h-screen bg-white dark:bg-dark-900 transition-colors duration-300">
            <PageHeader
                title={t('servicesPage.title')}
                subtitle={t('servicesPage.subtitle')}
                description={t('servicesPage.description')}
            />

            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Link to={`/services/${service.id}`}>
                                    <motion.div
                                        whileHover={{ y: -10, scale: 1.02 }}
                                        className="card-luxury dark:bg-dark-800 group cursor-pointer h-full border-2 border-transparent hover:border-yellow-500/50 transition-all"
                                    >
                                        {/* Service Image */}
                                        <div className="relative mb-6 rounded-xl overflow-hidden bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/10 dark:to-yellow-800/10">
                                            <img
                                                src={service.image}
                                                alt={t(`services.${service.key}.title`)}
                                                className="w-full h-64 object-contain group-hover:scale-110 transition-transform duration-500"
                                            />
                                            <div className="absolute top-4 right-4 rtl:right-auto rtl:left-4 w-16 h-16 bg-white/90 dark:bg-dark-900/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg text-3xl">
                                                {service.icon}
                                            </div>
                                        </div>

                                        {/* Service Info */}
                                        <h3 className="text-2xl font-bold mb-3 text-dark-900 dark:text-white group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">
                                            {t(`services.${service.key}.title`)}
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                                            {t(`services.${service.key}.description`)}
                                        </p>

                                        {/* CTA */}
                                        <div className="flex items-center space-x-2 rtl:space-x-reverse text-yellow-600 dark:text-yellow-400 font-semibold group-hover:space-x-3 rtl:group-hover:space-x-reverse transition-all">
                                            <span>{t('common.viewDetails')}</span>
                                            <svg className="w-5 h-5 group-hover:translate-x-2 rtl:group-hover:-translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </div>

                                        {/* Hover Effect */}
                                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left rtl:origin-right gold-glow" />
                                    </motion.div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section-padding bg-gray-50 dark:bg-dark-800">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-4xl font-bold mb-4 text-dark-900 dark:text-white">
                            {t('servicesPage.whyChoose.title')}
                        </h2>
                    </motion.div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[1, 2, 3].map((item, index) => (
                            <motion.div
                                key={item}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="card-luxury dark:bg-dark-900 text-center"
                            >
                                <div className="text-5xl mb-4">
                                    {item === 1 ? '⚡' : item === 2 ? '🔒' : '💰'}
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-dark-900 dark:text-white">
                                    {t(`servicesPage.whyChoose.reason${item}.title`)}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300">
                                    {t(`servicesPage.whyChoose.reason${item}.desc`)}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default OurServicesPage;
