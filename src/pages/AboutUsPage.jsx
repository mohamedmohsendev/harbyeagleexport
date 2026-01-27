import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import PageHeader from '../components/shared/PageHeader';

const AboutUsPage = () => {
    const { t } = useTranslation();
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    const values = [
        { icon: '🎯', titleKey: 'aboutPage.values.excellence.title', descKey: 'aboutPage.values.excellence.desc' },
        { icon: '🤝', titleKey: 'aboutPage.values.trust.title', descKey: 'aboutPage.values.trust.desc' },
        { icon: '💡', titleKey: 'aboutPage.values.innovation.title', descKey: 'aboutPage.values.innovation.desc' },
        { icon: '🌍', titleKey: 'aboutPage.values.sustainability.title', descKey: 'aboutPage.values.sustainability.desc' }
    ];

    const stats = [
        { number: '10+', labelKey: 'aboutPage.stats.years' },
        { number: '1000+', labelKey: 'aboutPage.stats.clientsLabel' },
        { number: '50+', labelKey: 'aboutPage.stats.countriesLabel' },
        { number: '10000+', labelKey: 'aboutPage.stats.shipmentsLabel' }
    ];

    const milestones = [
        { year: '2014', titleKey: 'aboutPage.timeline.founded.title', descKey: 'aboutPage.timeline.founded.desc' },
        { year: '2016', titleKey: 'aboutPage.timeline.expansion.title', descKey: 'aboutPage.timeline.expansion.desc' },
        { year: '2019', titleKey: 'aboutPage.timeline.certification.title', descKey: 'aboutPage.timeline.certification.desc' },
        { year: '2022', titleKey: 'aboutPage.timeline.digital.title', descKey: 'aboutPage.timeline.digital.desc' },
        { year: '2026', titleKey: 'aboutPage.timeline.global.title', descKey: 'aboutPage.timeline.global.desc' }
    ];

    return (
        <div className="min-h-screen bg-white dark:bg-dark-900 transition-colors duration-300">
            <PageHeader
                title={t('aboutPage.title')}
                subtitle={t('aboutPage.subtitle')}
                description={t('aboutPage.description')}
            />

            {/* Our Story */}
            <section className="section-padding bg-gray-50 dark:bg-dark-800">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl font-bold mb-6 text-dark-900 dark:text-white">
                                {t('aboutPage.story.title')}
                            </h2>
                            <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                                {t('aboutPage.story.content', { returnObjects: true }).map((paragraph, idx) => (
                                    <p key={idx}>{paragraph}</p>
                                ))}
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <img
                                src="/images/about_company_team_1769140260552.png"
                                alt="Our Team"
                                className="rounded-2xl shadow-float-lg w-full"
                            />
                            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-yellow-500/20 rounded-full blur-3xl"></div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid md:grid-cols-2 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="card-luxury dark:bg-dark-800 border-t-4 border-yellow-500"
                        >
                            <div className="text-5xl mb-4">🎯</div>
                            <h3 className="text-2xl font-bold mb-4 text-dark-900 dark:text-white">
                                {t('aboutPage.mission.title')}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                {t('aboutPage.mission.content')}
                            </p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="card-luxury dark:bg-dark-800 border-t-4 border-yellow-500"
                        >
                            <div className="text-5xl mb-4">🔭</div>
                            <h3 className="text-2xl font-bold mb-4 text-dark-900 dark:text-white">
                                {t('aboutPage.vision.title')}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                {t('aboutPage.vision.content')}
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="section-padding bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
                <div className="container-custom">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.labelKey}
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                                <div className="text-yellow-100 font-semibold">{t(stat.labelKey)}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="section-padding">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-4xl font-bold mb-4 text-dark-900 dark:text-white">
                            {t('aboutPage.values.title')}
                        </h2>
                        <p className="text-gray-600 dark:text-gray-300 text-lg">
                            {t('aboutPage.values.subtitle')}
                        </p>
                    </motion.div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.titleKey}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -10 }}
                                className="card-luxury dark:bg-dark-800 text-center group"
                            >
                                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                                    {value.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-dark-900 dark:text-white">
                                    {t(value.titleKey)}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300">
                                    {t(value.descKey)}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="section-padding bg-gray-50 dark:bg-dark-800">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-4xl font-bold mb-4 text-dark-900 dark:text-white">
                            {t('aboutPage.timeline.title')}
                        </h2>
                    </motion.div>
                    <div className="max-w-4xl mx-auto">
                        {milestones.map((milestone, index) => (
                            <motion.div
                                key={milestone.year}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="relative pl-8 pb-12 border-l-4 border-yellow-500 last:pb-0"
                            >
                                <div className="absolute -left-3 top-0 w-6 h-6 bg-yellow-500 rounded-full border-4 border-white dark:border-dark-800"></div>
                                <div className="card-luxury dark:bg-dark-900 ml-4">
                                    <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">
                                        {milestone.year}
                                    </div>
                                    <h3 className="text-xl font-bold mb-2 text-dark-900 dark:text-white">
                                        {t(milestone.titleKey)}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-300">
                                        {t(milestone.descKey)}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutUsPage;
