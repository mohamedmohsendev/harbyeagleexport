import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import PageHeader from '../../components/shared/PageHeader';
import ScrollToTop from '../../components/shared/ScrollToTop';
import { useNavigate } from 'react-router-dom';

const CustomerSupport = () => {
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

    const supportChannels = [
        {
            icon: '/images/support_phone_icon_1769357536159.png',
            title: t('featuresPage.support.channels.phone.title'),
            desc: t('featuresPage.support.channels.phone.desc')
        },
        {
            icon: '/images/support_email_icon_1769357550139.png',
            title: t('featuresPage.support.channels.email.title'),
            desc: t('featuresPage.support.channels.email.desc')
        },
        {
            icon: '/images/support_chat_icon_1769357563797.png',
            title: t('featuresPage.support.channels.chat.title'),
            desc: t('featuresPage.support.channels.chat.desc')
        },
        {
            icon: '/images/support_whatsapp_icon_1769357578085.png',
            title: t('featuresPage.support.channels.whatsapp.title'),
            desc: t('featuresPage.support.channels.whatsapp.desc')
        }
    ];

    const features = [
        {
            icon: '/images/support_24_7_icon.png',
            title: t('featuresPage.support.features.available.title'),
            desc: t('featuresPage.support.features.available.desc')
        },
        {
            icon: '/images/multilingual_support_icon.png',
            title: t('featuresPage.support.features.multilingual.title'),
            desc: t('featuresPage.support.features.multilingual.desc')
        },
        {
            icon: '/images/expert_team_icon.png',
            title: t('featuresPage.support.features.expert.title'),
            desc: t('featuresPage.support.features.expert.desc')
        },
        {
            icon: '/images/quick_response_icon.png',
            title: t('featuresPage.support.features.fast.title'),
            desc: t('featuresPage.support.features.fast.desc')
        },
        {
            icon: '/images/shipment_tracking_icon.png',
            title: t('featuresPage.support.features.tracking.title'),
            desc: t('featuresPage.support.features.tracking.desc')
        },
        {
            icon: '/images/account_manager_icon.png',
            title: t('featuresPage.support.features.dedicated.title'),
            desc: t('featuresPage.support.features.dedicated.desc')
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
            <ScrollToTop />
            <PageHeader
                title={t('featuresPage.support.title')}
                subtitle={t('featuresPage.support.subtitle')}
                description={t('featuresPage.support.description')}
            />

            <div className="container-custom py-20">
                {/* Intro Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl mx-auto text-center mb-16"
                >
                    <h2 className="text-3xl font-bold mb-6 text-dark-900 dark:text-white">
                        {t('featuresPage.support.intro.title')}
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                        {t('featuresPage.support.intro.content')}
                    </p>
                </motion.div>

                {/* Support Channels */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-20"
                >
                    <h2 className="text-3xl font-bold mb-8 text-dark-900 dark:text-white text-center">
                        {t('featuresPage.support.channelsTitle')}
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {supportChannels.map((channel, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                className="card-luxury dark:bg-dark-800 text-center hover:shadow-xl transition-all"
                            >
                                <img
                                    src={channel.icon}
                                    alt={channel.title}
                                    className="w-20 h-20 mb-4 mx-auto object-contain"
                                />
                                <h3 className="text-xl font-bold mb-2 text-dark-900 dark:text-white">
                                    {channel.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300">
                                    {channel.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Features Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-16"
                >
                    <h2 className="text-3xl font-bold mb-8 text-dark-900 dark:text-white text-center">
                        {t('featuresPage.support.featuresTitle')}
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="card-luxury dark:bg-dark-800 hover:shadow-xl transition-all"
                            >
                                {typeof feature.icon === 'string' && feature.icon.startsWith('/images/') ? (
                                    <img
                                        src={feature.icon}
                                        alt={feature.title}
                                        className="w-16 h-16 mb-4 object-contain"
                                    />
                                ) : (
                                    <div className="text-4xl mb-4">{feature.icon}</div>
                                )}
                                <h3 className="text-xl font-bold mb-2 text-dark-900 dark:text-white">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300">
                                    {feature.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-12 text-white"
                >
                    <h2 className="text-3xl font-bold mb-6">
                        {t('featuresPage.support.cta.title')}
                    </h2>
                    <p className="text-xl mb-8 opacity-90">
                        {t('featuresPage.support.cta.subtitle')}
                    </p>
                    <button onClick={handleContactClick} className="bg-white text-primary-500 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors inline-block">
                        {t('common.contactUs')}
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

export default CustomerSupport;
