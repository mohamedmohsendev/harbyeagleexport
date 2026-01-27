import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
    const { t } = useTranslation();
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1
    });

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
        hidden: { x: -50, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: { duration: 0.6 }
        }
    };

    const imageVariants = {
        hidden: { x: 50, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: { duration: 0.8 }
        }
    };

    const points = t('about.points', { returnObjects: true });

    return (
        <section id="about" className="section-padding bg-gray-50 dark:bg-dark-800 transition-colors duration-300">
            <div className="container-custom">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <motion.div
                        ref={ref}
                        variants={containerVariants}
                        initial="hidden"
                        animate={inView ? "visible" : "hidden"}
                    >
                        <motion.p variants={itemVariants} className="text-yellow-600 dark:text-yellow-400 font-semibold mb-4 uppercase tracking-wider">
                            {t('about.subtitle')}
                        </motion.p>

                        <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold mb-6 text-dark-900 dark:text-white">
                            {t('about.title')}
                        </motion.h2>

                        <motion.p variants={itemVariants} className="text-gray-600 dark:text-gray-300 text-lg mb-8 leading-relaxed">
                            {t('about.description')}
                        </motion.p>

                        <motion.ul variants={containerVariants} className="space-y-4 mb-8">
                            {points.map((point, index) => (
                                <motion.li
                                    key={index}
                                    variants={itemVariants}
                                    className="flex items-start space-x-3 rtl:space-x-reverse"
                                >
                                    <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mt-1 shadow-lg">
                                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <p className="text-gray-700 dark:text-gray-300 flex-1">{point}</p>
                                </motion.li>
                            ))}
                        </motion.ul>

                        <motion.a
                            variants={itemVariants}
                            href="#contact"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="btn-primary inline-block"
                        >
                            {t('about.cta')}
                        </motion.a>
                    </motion.div>

                    {/* Image */}
                    <motion.div
                        variants={imageVariants}
                        initial="hidden"
                        animate={inView ? "visible" : "hidden"}
                        className="relative"
                    >
                        <div className="relative rounded-2xl overflow-hidden shadow-float-lg ring-4 ring-yellow-500/20">
                            <img
                                src="/images/about_company_team_1769140260552.png"
                                alt="Harpy Eagle Professional Team"
                                className="w-full h-full object-cover aspect-[4/5]"
                            />
                            {/* Gold Overlay on Hover */}
                            <div className="absolute inset-0 bg-gradient-to-t from-yellow-600/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                        </div>

                        {/* Floating Stats */}
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={inView ? { scale: 1 } : { scale: 0 }}
                            transition={{ delay: 0.5 }}
                            className="absolute -bottom-6 -left-6 bg-white dark:bg-dark-900 rounded-xl shadow-gold p-6 border-2 border-yellow-500/30"
                        >
                            <div className="text-center">
                                <div className="text-4xl font-bold text-gradient-gold mb-1">{t('aboutPage.stats.experience.value')}</div>
                                <div className="text-sm text-gray-600 dark:text-gray-300">{t('aboutPage.stats.experience.label')}</div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ scale: 0 }}
                            animate={inView ? { scale: 1 } : { scale: 0 }}
                            transition={{ delay: 0.7 }}
                            className="absolute -top-6 -right-6 bg-white dark:bg-dark-900 rounded-xl shadow-gold p-6 border-2 border-yellow-500/30"
                        >
                            <div className="text-center">
                                <div className="text-4xl font-bold text-gradient-gold mb-1">{t('aboutPage.stats.clients.value')}</div>
                                <div className="text-sm text-gray-600 dark:text-gray-300">{t('aboutPage.stats.clients.label')}</div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
