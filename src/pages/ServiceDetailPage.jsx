import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import PageHeader from '../components/shared/PageHeader';

const ServiceDetailPage = () => {
    const { serviceId } = useParams();
    const { t } = useTranslation();

    const serviceMap = {
        'air-freight': 'airFreight',
        'road-freight': 'roadFreight',
        'ocean-freight': 'oceanFreight',
        'export': 'export',
        'customs-clearance': 'customsClearance',
        'domestic-transport': 'domesticTransport'
    };

    const serviceKey = serviceMap[serviceId] || 'airFreight';

    const serviceImages = {
        'air-freight': '/images/air_freight_luxury_1769207341867.png',
        'road-freight': '/images/road_freight_luxury_1769207369291.png',
        'ocean-freight': '/images/ocean_freight_luxury_1769207355473.png',
        'export': '/images/export_services_luxury_1769207384227.png',
        'customs-clearance': '/images/customs_clearance_luxury_1769207398395.png',
        'domestic-transport': '/images/domestic_transport_luxury_1769207411523.png'
    };

    const features = [1, 2, 3, 4];
    const processSteps = [1, 2, 3, 4];
    const faqs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const stats = [1, 2, 3, 4];
    const whyChooseUs = [1, 2, 3];

    return (
        <div className="min-h-screen bg-white dark:bg-dark-900 transition-colors duration-300">
            <PageHeader
                title={t(`services.${serviceKey}.title`)}
                subtitle={t('serviceDetail.subtitle')}
                description={t(`services.${serviceKey}.description`)}
                backgroundImage={serviceImages[serviceId]}
            />

            {/* Service Overview */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl font-bold mb-6 text-dark-900 dark:text-white">
                                {t('serviceDetail.overview.title')}
                            </h2>
                            <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                                {t(`serviceDetail.${serviceKey}.overview`, { returnObjects: true }).map((paragraph, idx) => (
                                    <p key={idx}>{paragraph}</p>
                                ))}
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <img
                                src={serviceImages[serviceId]}
                                alt={t(`services.${serviceKey}.title`)}
                                className="rounded-2xl shadow-float-lg w-full"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Key Features */}
            <section className="section-padding bg-gray-50 dark:bg-dark-800">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl font-bold mb-4 text-dark-900 dark:text-white">
                            {t('serviceDetail.features.title')}
                        </h2>
                    </motion.div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((num, index) => (
                            <motion.div
                                key={num}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="card-luxury dark:bg-dark-900 text-center"
                            >
                                <div className="text-4xl mb-3">✓</div>
                                <h3 className="font-bold text-dark-900 dark:text-white mb-2">
                                    {t(`serviceDetail.${serviceKey}.features.${num}.title`)}
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-300">
                                    {t(`serviceDetail.${serviceKey}.features.${num}.desc`)}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="section-padding">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl font-bold mb-4 text-dark-900 dark:text-white">
                            {t('serviceDetail.process.title')}
                        </h2>
                    </motion.div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {processSteps.map((step, index) => (
                            <motion.div
                                key={step}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative"
                            >
                                <div className="card-luxury dark:bg-dark-800">
                                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center text-white font-bold text-xl mb-4">
                                        {step}
                                    </div>
                                    <h3 className="font-bold text-dark-900 dark:text-white mb-2">
                                        {t(`serviceDetail.${serviceKey}.process.${step}.title`)}
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-300">
                                        {t(`serviceDetail.${serviceKey}.process.${step}.desc`)}
                                    </p>
                                </div>
                                {index < processSteps.length - 1 && (
                                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-yellow-500"></div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Statistics */}
            <section className="section-padding bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl font-bold mb-4">
                            {t('serviceDetail.stats.title')}
                        </h2>
                    </motion.div>
                    <div className="grid md:grid-cols-4 gap-8">
                        {stats.map((num, index) => (
                            <motion.div
                                key={num}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="text-5xl font-bold mb-2">
                                    {t(`serviceDetail.${serviceKey}.stats.${num}.number`)}
                                </div>
                                <div className="text-xl opacity-90">
                                    {t(`serviceDetail.${serviceKey}.stats.${num}.label`)}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section-padding">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl font-bold mb-4 text-dark-900 dark:text-white">
                            {t('serviceDetail.whyChooseUs.title')}
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                            {t('serviceDetail.whyChooseUs.subtitle')}
                        </p>
                    </motion.div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {whyChooseUs.map((num, index) => (
                            <motion.div
                                key={num}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="card-luxury dark:bg-dark-800 text-center"
                            >
                                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
                                    {num}
                                </div>
                                <h3 className="font-bold text-xl text-dark-900 dark:text-white mb-3">
                                    {t(`serviceDetail.${serviceKey}.whyChooseUs.${num}.title`)}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300">
                                    {t(`serviceDetail.${serviceKey}.whyChooseUs.${num}.desc`)}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="section-padding bg-gray-50 dark:bg-dark-800">
                <div className="container-custom max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl font-bold mb-4 text-dark-900 dark:text-white">
                            {t('serviceDetail.faq.title')}
                        </h2>
                    </motion.div>
                    <div className="space-y-6">
                        {faqs.map((num, index) => (
                            <motion.div
                                key={num}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="card-luxury dark:bg-dark-900"
                            >
                                <h3 className="font-bold text-lg text-dark-900 dark:text-white mb-3">
                                    {t(`serviceDetail.${serviceKey}.faq.${num}.question`)}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300">
                                    {t(`serviceDetail.${serviceKey}.faq.${num}.answer`)}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
                <div className="container-custom text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold mb-4">
                            {t('serviceDetail.cta.title')}
                        </h2>
                        <p className="text-xl mb-8 text-yellow-100">
                            {t('serviceDetail.cta.subtitle')}
                        </p>
                        <Link
                            to="/#contact"
                            className="inline-block px-8 py-4 bg-white text-yellow-600 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-lg"
                        >
                            {t('common.contactUs')}
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default ServiceDetailPage;
