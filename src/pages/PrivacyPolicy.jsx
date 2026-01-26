import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import PageHeader from '../components/shared/PageHeader';

const PrivacyPolicy = () => {
    const { t } = useTranslation();

    const sections = [
        {
            titleKey: 'privacy.dataCollection.title',
            contentKey: 'privacy.dataCollection.content',
            icon: '📊'
        },
        {
            titleKey: 'privacy.dataUsage.title',
            contentKey: 'privacy.dataUsage.content',
            icon: '🔒'
        },
        {
            titleKey: 'privacy.cookies.title',
            contentKey: 'privacy.cookies.content',
            icon: '🍪'
        },
        {
            titleKey: 'privacy.thirdParty.title',
            contentKey: 'privacy.thirdParty.content',
            icon: '🤝'
        },
        {
            titleKey: 'privacy.userRights.title',
            contentKey: 'privacy.userRights.content',
            icon: '⚖️'
        },
        {
            titleKey: 'privacy.contact.title',
            contentKey: 'privacy.contact.content',
            icon: '📧'
        }
    ];

    return (
        <div className="min-h-screen bg-white dark:bg-dark-900 transition-colors duration-300">
            <PageHeader
                title={t('privacy.title')}
                subtitle={t('privacy.subtitle')}
                description={t('privacy.description')}
            />

            <div className="section-padding">
                <div className="container-custom max-w-5xl">
                    {/* Last Updated */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-12 p-6 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 rounded-r-lg"
                    >
                        <p className="text-gray-700 dark:text-gray-300">
                            <span className="font-semibold">{t('privacy.lastUpdated')}:</span> {t('privacy.updateDate')}
                        </p>
                    </motion.div>

                    {/* Sections */}
                    <div className="space-y-12">
                        {sections.map((section, index) => (
                            <motion.div
                                key={section.titleKey}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="card-luxury dark:bg-dark-800 border-l-4 border-yellow-500"
                            >
                                <div className="flex items-start space-x-4 rtl:space-x-reverse">
                                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center text-2xl shadow-lg">
                                        {section.icon}
                                    </div>
                                    <div className="flex-1">
                                        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-dark-900 dark:text-white">
                                            {t(section.titleKey)}
                                        </h2>
                                        <div className="text-gray-600 dark:text-gray-300 leading-relaxed space-y-4">
                                            {t(section.contentKey, { returnObjects: true }).map((paragraph, idx) => (
                                                <p key={idx}>{paragraph}</p>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Contact Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-16 p-8 bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-2xl border-2 border-yellow-500/30"
                    >
                        <h3 className="text-2xl font-bold mb-4 text-dark-900 dark:text-white">
                            {t('privacy.questions')}
                        </h3>
                        <p className="text-gray-700 dark:text-gray-300 mb-6">
                            {t('privacy.questionsText')}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href="mailto:info@harpyeagle.com"
                                className="btn-primary inline-flex items-center justify-center space-x-2 rtl:space-x-reverse"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <span>{t('common.contactUs')}</span>
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
