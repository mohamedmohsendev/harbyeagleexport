import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import PageHeader from '../components/shared/PageHeader';
import MediaSlider from '../components/shared/MediaSlider';

const ProductDetailPage = () => {
    const { productId } = useParams();
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();

    const handleRequestQuote = () => {
        navigate('/');
        setTimeout(() => {
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    };

    const productsData = {
        'fresh-crops': {
            name: 'Fresh Crops',
            nameAr: 'محاصيل طازجة',
            category: 'freshCrops',
            image: '/images/fresh_vegetables_export_1769140182299.png',
            gallery_images: [
                '/images/fresh_vegetables_export_1769140182299.png',
                '/images/food_products_export_1769140230147.png'
            ],
            gallery_videos: [],
            emoji: '🌾'
        },
        'fresh-vegetables': {
            name: 'Fresh Vegetables',
            nameAr: 'خضروات طازجة',
            category: 'vegetables',
            image: '/images/fresh_vegetables_export_1769140182299.png',
            gallery_images: [
                '/images/fresh_vegetables_export_1769140182299.png'
            ],
            gallery_videos: [],
            emoji: '🥬'
        },
        'fresh-fruits': {
            name: 'Fresh Fruits',
            nameAr: 'فواكه طازجة',
            category: 'vegetables',
            image: '/images/fresh_vegetables_export_1769140182299.png',
            gallery_images: [
                '/images/fresh_vegetables_export_1769140182299.png'
            ],
            gallery_videos: [],
            emoji: '🍎'
        },
        'food-products': {
            name: 'Food Products',
            nameAr: 'منتجات غذائية',
            category: 'foodProducts',
            image: '/images/food_products_export_1769140230147.png',
            gallery_images: [
                '/images/food_products_export_1769140230147.png'
            ],
            gallery_videos: [],
            emoji: '🍽️'
        },
        'alfalfa-hay': {
            name: 'Alfalfa Hay',
            nameAr: 'برسيم حجازي',
            category: 'alfalfa',
            image: '/images/alfalfa_hay_bales_1769140200169.png',
            gallery_images: [
                '/images/alfalfa_hay_bales_1769140200169.png'
            ],
            gallery_videos: [],
            emoji: '🌿'
        },
        'premium-charcoal': {
            name: 'Premium Charcoal',
            nameAr: 'فحم ممتاز',
            category: 'charcoal',
            image: '/images/alfalfa_hay_bales_1769140200169.png',
            gallery_images: [
                '/images/alfalfa_hay_bales_1769140200169.png'
            ],
            gallery_videos: [],
            emoji: '⚫'
        },
        'export-furniture': {
            name: 'Export Furniture',
            nameAr: 'موبيليا للتصدير',
            category: 'furniture',
            image: '/images/furniture_export_1769140215352.png',
            gallery_images: [
                '/images/furniture_export_1769140215352.png'
            ],
            gallery_videos: [],
            emoji: '🪑'
        },
        'legumes-beans': {
            name: 'Legumes & Beans',
            nameAr: 'بقوليات',
            category: 'legumes',
            image: '/images/food_products_export_1769140230147.png',
            gallery_images: [
                '/images/food_products_export_1769140230147.png'
            ],
            gallery_videos: [],
            emoji: '🫘'
        }
    };

    const product = productsData[productId] || productsData['fresh-crops'];
    const productName = i18n.language === 'ar' ? product.nameAr : product.name;

    const specifications = [1, 2, 3, 4];
    const benefits = [1, 2, 3];

    return (
        <div className="min-h-screen bg-white dark:bg-dark-900 transition-colors duration-300">
            <PageHeader
                title={productName}
                subtitle={t('productDetail.subtitle')}
                description={t(`productDetail.${productId}.shortDesc`)}
                backgroundImage={product.image}
            />

            {/* Product Overview */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-start">
                        {/* Product Media Gallery */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="sticky top-24"
                        >
                            <MediaSlider
                                images={product.gallery_images || [product.image]}
                                videos={product.gallery_videos || []}
                                productName={productName}
                            />
                            {product.emoji && (
                                <div className="absolute top-6 right-6 rtl:right-auto rtl:left-6 w-16 h-16 bg-white/90 dark:bg-dark-900/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg text-4xl z-20 pointer-events-none">
                                    {product.emoji}
                                </div>
                            )}
                        </motion.div>

                        {/* Product Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="inline-block px-4 py-2 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-full text-sm font-semibold mb-4">
                                {t(`products.categories.${product.category}`)}
                            </div>

                            <h1 className="text-4xl font-bold mb-6 text-dark-900 dark:text-white">
                                {productName}
                            </h1>

                            <div className="prose prose-lg dark:prose-invert max-w-none mb-8">
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                    {t(`productDetail.${productId}.description`)}
                                </p>
                            </div>

                            {/* Specifications */}
                            <div className="card-luxury dark:bg-dark-800 mb-6">
                                <h3 className="text-2xl font-bold mb-4 text-dark-900 dark:text-white">
                                    {t('productDetail.specifications')}
                                </h3>
                                <ul className="space-y-3">
                                    {specifications.map((num) => (
                                        <li key={num} className="flex items-start space-x-3 rtl:space-x-reverse">
                                            <svg className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span className="text-gray-600 dark:text-gray-300">
                                                {t(`productDetail.${productId}.specs.${num}`)}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button
                                    onClick={handleRequestQuote}
                                    className="btn-primary text-center"
                                >
                                    {t('productDetail.requestQuote')}
                                </button>
                                <Link
                                    to="/products"
                                    className="px-8 py-4 bg-gray-100 dark:bg-dark-800 text-gray-700 dark:text-gray-300 rounded-full font-semibold hover:bg-gray-200 dark:hover:bg-dark-700 transition-colors text-center"
                                >
                                    {t('productDetail.backToProducts')}
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="section-padding bg-gray-50 dark:bg-dark-800">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl font-bold mb-4 text-dark-900 dark:text-white">
                            {t('productDetail.benefits.title')}
                        </h2>
                    </motion.div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {benefits.map((num, index) => (
                            <motion.div
                                key={num}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="card-luxury dark:bg-dark-900 text-center"
                            >
                                <div className="text-5xl mb-4">
                                    {num === 1 ? '✓' : num === 2 ? '🌟' : '🚀'}
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-dark-900 dark:text-white">
                                    {t(`productDetail.${productId}.benefits.${num}.title`)}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300">
                                    {t(`productDetail.${productId}.benefits.${num}.desc`)}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Export Information */}
            <section className="section-padding">
                <div className="container-custom max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="card-luxury dark:bg-dark-800 border-l-4 border-yellow-500"
                    >
                        <h3 className="text-2xl font-bold mb-4 text-dark-900 dark:text-white flex items-center">
                            <span className="text-3xl ml-3 rtl:ml-0 rtl:mr-3">🌍</span>
                            {t('productDetail.exportInfo.title')}
                        </h3>
                        <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                            {t(`productDetail.${productId}.exportInfo`, { returnObjects: true }).map((info, idx) => (
                                <p key={idx}>{info}</p>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
                <div className="container-custom text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold mb-4">
                            {t('productDetail.cta.title')}
                        </h2>
                        <p className="text-xl mb-8 text-yellow-100">
                            {t('productDetail.cta.subtitle')}
                        </p>
                        <button
                            onClick={handleRequestQuote}
                            className="inline-block px-8 py-4 bg-white text-yellow-600 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-lg"
                        >
                            {t('common.contactUs')}
                        </button>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default ProductDetailPage;
