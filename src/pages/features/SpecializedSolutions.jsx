import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import PageHeader from '../../components/shared/PageHeader';

const SpecializedSolutions = () => {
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

    const solutions = [
        {
            icon: '/images/industry_manufacturing_icon_1769357338620.png',
            title: t('featuresPage.solutions.industrial.title'),
            desc: t('featuresPage.solutions.industrial.desc')
        },
        {
            icon: '/images/industry_agricultural_icon_1769357352453.png',
            title: t('featuresPage.solutions.agricultural.title'),
            desc: t('featuresPage.solutions.agricultural.desc')
        },
        {
            icon: '/images/industry_pharmaceutical_icon_1769357367414.png',
            title: t('featuresPage.solutions.pharmaceutical.title'),
            desc: t('featuresPage.solutions.pharmaceutical.desc')
        },
        {
            icon: '/images/industry_retail_icon_1769357380859.png',
            title: t('featuresPage.solutions.retail.title'),
            desc: t('featuresPage.solutions.retail.desc')
        },
        {
            icon: '/images/industry_electronics_icon_1769357394745.png',
            title: t('featuresPage.solutions.electronics.title'),
            desc: t('featuresPage.solutions.electronics.desc')
        },
        {
            icon: '/images/industry_food_icon_1769357408139.png',
            title: t('featuresPage.solutions.food.title'),
            desc: t('featuresPage.solutions.food.desc')
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
            <PageHeader
                title={t('featuresPage.solutions.title')}
                subtitle={t('featuresPage.solutions.subtitle')}
                description={t('featuresPage.solutions.description')}
            />

            <div className="container-custom py-20">
                {/* Introduction */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl mx-auto text-center mb-16"
                >
                    <h2 className="text-3xl font-bold mb-6 text-dark-900 dark:text-white">
                        {t('featuresPage.solutions.intro.title')}
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                        {t('featuresPage.solutions.intro.content')}
                    </p>
                </motion.div>

                {/* Solutions Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                    {solutions.map((solution, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="card-luxury dark:bg-dark-800 hover:shadow-2xl transition-all duration-300 group"
                        >
                            <img
                                src={solution.icon}
                                alt={solution.title}
                                className="w-20 h-20 mb-4 object-contain"
                            />
                            <h3 className="text-xl font-bold mb-3 text-dark-900 dark:text-white group-hover:text-primary-500 transition-colors">
                                {solution.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                {solution.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* How We Design Solutions */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="card-luxury dark:bg-dark-800 mb-20"
                >
                    <h2 className="text-3xl font-bold mb-8 text-dark-900 dark:text-white text-center">
                        {t('featuresPage.solutions.process.title')}
                    </h2>
                    <div className="grid md:grid-cols-4 gap-6">
                        {[1, 2, 3, 4].map((step) => (
                            <div key={step} className="text-center">
                                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                                    {step}
                                </div>
                                <h4 className="font-bold mb-2 text-dark-900 dark:text-white">
                                    {t(`featuresPage.solutions.process.step${step}.title`)}
                                </h4>
                                <p className="text-sm text-gray-600 dark:text-gray-300">
                                    {t(`featuresPage.solutions.process.step${step}.desc`)}
                                </p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center"
                >
                    <h2 className="text-3xl font-bold mb-6 text-dark-900 dark:text-white">
                        {t('featuresPage.solutions.cta.title')}
                    </h2>
                    <p className="text-xl mb-8 text-gray-600 dark:text-gray-300">
                        {t('featuresPage.solutions.cta.subtitle')}
                    </p>
                    <button onClick={handleContactClick} className="btn-primary inline-block">
                        {t('common.contactUs')}
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

export default SpecializedSolutions;
