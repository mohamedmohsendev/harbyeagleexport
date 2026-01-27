import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import PageHeader from '../../components/shared/PageHeader';
import ScrollToTop from '../../components/shared/ScrollToTop';
import { useNavigate } from 'react-router-dom';

const LocalCoverage = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const handleContactClick = () => {
        navigate('/');
        setTimeout(() => {
            const element = document.querySelector('#contact');
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    };

    const networkStats = [
        {
            icon: '/images/local_coverage_support_icon.png',
            number: t('featuresPage.network.stats.countries'),
            label: t('featuresPage.network.stats.countriesLabel')
        },
        {
            icon: '/images/local_coverage_satisfaction_icon.png',
            number: t('featuresPage.network.stats.airports'),
            label: t('featuresPage.network.stats.airportsLabel')
        },
        {
            icon: '/images/nationwide_coverage_icon.png',
            number: t('featuresPage.network.stats.ports'),
            label: t('featuresPage.network.stats.portsLabel')
        },
        {
            icon: '/images/local_coverage_fleet_icon.png',
            number: t('featuresPage.network.stats.partners'),
            label: t('featuresPage.network.stats.partnersLabel')
        }
    ];

    const regions = [
        {
            icon: '/images/region_cairo.png',
            title: t('featuresPage.network.regions.middleEast.title'),
            desc: t('featuresPage.network.regions.middleEast.desc')
        },
        {
            icon: '/images/region_alexandria.png',
            title: t('featuresPage.network.regions.asia.title'),
            desc: t('featuresPage.network.regions.asia.desc')
        },
        {
            icon: '/images/region_delta.png',
            title: t('featuresPage.network.regions.europe.title'),
            desc: t('featuresPage.network.regions.europe.desc')
        },
        {
            icon: '/images/region_africa_icon_1769357479187.png',
            title: t('featuresPage.network.regions.africa.title'),
            desc: t('featuresPage.network.regions.africa.desc')
        },
        {
            icon: '/images/region_americas_icon_1769357494306.png',
            title: t('featuresPage.network.regions.americas.title'),
            desc: t('featuresPage.network.regions.americas.desc')
        },
        {
            icon: '/images/region_oceania_icon_1769357509380.png',
            title: t('featuresPage.network.regions.oceania.title'),
            desc: t('featuresPage.network.regions.oceania.desc')
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
            <ScrollToTop />
            <PageHeader
                title={t('featuresPage.network.title')}
                subtitle={t('featuresPage.network.subtitle')}
                description={t('featuresPage.network.description')}
            />

            <div className="container-custom py-20">
                {/* Intro Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl mx-auto text-center mb-16"
                >
                    <h2 className="text-3xl font-bold mb-6 text-dark-900 dark:text-white">
                        {t('featuresPage.network.intro.title')}
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                        {t('featuresPage.network.intro.content')}
                    </p>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid md:grid-cols-4 gap-6 mb-20">
                    {networkStats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="card-luxury dark:bg-dark-800 text-center"
                        >
                            <img
                                src={stat.icon}
                                alt={stat.label}
                                className="w-20 h-20 mx-auto mb-4 object-contain"
                            />
                            <div className="text-3xl font-bold text-primary-500 mb-2">
                                {stat.number}
                            </div>
                            <div className="text-gray-600 dark:text-gray-300">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Regions Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-16"
                >
                    <h2 className="text-3xl font-bold mb-8 text-dark-900 dark:text-white text-center">
                        {t('featuresPage.network.regionsTitle')}
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {regions.map((region, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="card-luxury dark:bg-dark-800 hover:shadow-xl transition-all overflow-hidden"
                            >
                                <img
                                    src={region.icon}
                                    alt={region.title}
                                    className="w-full h-48 object-cover mb-4 rounded-lg"
                                />
                                <h3 className="text-xl font-bold mb-2 text-dark-900 dark:text-white">
                                    {region.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300">
                                    {region.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center"
                >
                    <h2 className="text-3xl font-bold mb-6 text-dark-900 dark:text-white">
                        {t('featuresPage.network.cta.title')}
                    </h2>
                    <p className="text-xl mb-8 text-gray-600 dark:text-gray-300">
                        {t('featuresPage.network.cta.subtitle')}
                    </p>
                    <button onClick={handleContactClick} className="btn-primary inline-block">
                        {t('common.contactUs')}
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

export default LocalCoverage;
