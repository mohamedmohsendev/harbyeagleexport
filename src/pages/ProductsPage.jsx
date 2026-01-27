import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../components/shared/PageHeader';
import { getProducts } from '../api/products';

const ProductsPage = () => {
    const { t, i18n } = useTranslation();
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            setLoading(true);
            const result = await getProducts();
            if (result.success) {
                const productsData = result.data;
                setProducts(productsData);
                
                // Extract unique categories from products
                const uniqueCategories = new Map();
                productsData.forEach(product => {
                    if (!uniqueCategories.has(product.category_id)) {
                        uniqueCategories.set(product.category_id, {
                            key: product.category_id?.toString() || 'unknown',
                            label: i18n.language === 'ar' ? product.category_name_ar : product.category_name_en,
                            icon: product.emoji || '📦'
                        });
                    }
                });
                
                // Add "all" category at the beginning
                const categoriesArray = [
                    { key: 'all', label: t('products.viewAll'), icon: '📦' },
                    ...Array.from(uniqueCategories.values())
                ];
                
                setCategories(categoriesArray);
            } else {
                setError(result.error || 'فشل تحميل المنتجات');
            }
        } catch (err) {
            console.error('Error loading products:', err);
            setError('حدث خطأ في تحميل المنتجات');
        } finally {
            setLoading(false);
        }
    };

    const filteredProducts = selectedCategory === 'all'
        ? products
        : products.filter(p => p.category_id?.toString() === selectedCategory);

    if (loading) {
        return (
            <div className="min-h-screen bg-white dark:bg-dark-900 transition-colors duration-300">
                <PageHeader
                    title={t('productsPage.title')}
                    subtitle={t('productsPage.subtitle')}
                    description={t('productsPage.description')}
                />
                <div className="section-padding flex items-center justify-center">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-yellow-500 mx-auto"></div>
                        <p className="mt-4 text-gray-600 dark:text-gray-400">{t('common.loading')}</p>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-white dark:bg-dark-900 transition-colors duration-300">
                <PageHeader
                    title={t('productsPage.title')}
                    subtitle={t('productsPage.subtitle')}
                    description={t('productsPage.description')}
                />
                <div className="section-padding flex items-center justify-center">
                    <div className="text-center">
                        <div className="text-6xl mb-4">😔</div>
                        <p className="text-gray-600 dark:text-gray-400 mb-6">{error}</p>
                        <button 
                            onClick={loadProducts}
                            className="btn-primary"
                        >
                            {t('common.retry') || 'إعادة المحاولة'}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white dark:bg-dark-900 transition-colors duration-300">
            <PageHeader
                title={t('productsPage.title')}
                subtitle={t('productsPage.subtitle')}
                description={t('productsPage.description')}
            />

            <section className="section-padding">
                <div className="container-custom">
                    {/* Category Filter */}
                    <div className="flex flex-wrap justify-center gap-4 mb-12">
                        {categories.map((category) => (
                            <motion.button
                                key={category.key}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setSelectedCategory(category.key)}
                                className={`px-6 py-3 rounded-full font-semibold transition-all flex items-center space-x-2 rtl:space-x-reverse ${selectedCategory === category.key
                                        ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white shadow-gold'
                                        : 'bg-white dark:bg-dark-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-700 border-2 border-gray-200 dark:border-gray-700'
                                    }`}
                            >
                                <span className="text-xl">{category.icon}</span>
                                <span>{category.label}</span>
                            </motion.button>
                        ))}
                    </div>

                    {/* Products Grid */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={selectedCategory}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                        >
                            {filteredProducts.map((product, index) => (
                                <motion.div
                                    key={product.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <Link to={`/products/${product.id}`}>
                                        <motion.div
                                            whileHover={{ y: -10, scale: 1.02 }}
                                            className="card-luxury dark:bg-dark-800 group cursor-pointer border-2 border-transparent hover:border-yellow-500/50 transition-all relative overflow-hidden h-full"
                                        >
                                            {/* Product Image */}
                                            <div className="aspect-square bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/10 dark:to-yellow-800/10 rounded-xl mb-4 overflow-hidden relative">
                                                <img
                                                    src={product.image_url || '/images/placeholder.png'}
                                                    alt={i18n.language === 'ar' ? product.name_ar : product.name_en}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                    onError={(e) => {
                                                        e.target.src = '/images/placeholder.png';
                                                    }}
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-yellow-600/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                                {/* Emoji Badge */}
                                                {product.emoji && (
                                                    <div className="absolute top-3 right-3 rtl:right-auto rtl:left-3 w-12 h-12 bg-white/90 dark:bg-dark-900/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                                                        <span className="text-2xl">{product.emoji}</span>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Product Name */}
                                            <h3 className="text-xl font-bold text-dark-900 dark:text-white mb-2 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">
                                                {i18n.language === 'ar' ? product.name_ar : product.name_en}
                                            </h3>

                                            {/* Category Badge */}
                                            {product.category_name_ar && product.category_name_en && (
                                                <div className="inline-block px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-full text-sm font-semibold mb-4">
                                                    {i18n.language === 'ar' ? product.category_name_ar : product.category_name_en}
                                                </div>
                                            )}

                                            {/* Short Description */}
                                            {(product.short_description_ar || product.short_description_en) && (
                                                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                                                    {i18n.language === 'ar' ? product.short_description_ar : product.short_description_en}
                                                </p>
                                            )}

                                            {/* View Details */}
                                            <div className="flex items-center space-x-2 rtl:space-x-reverse text-yellow-600 dark:text-yellow-400 font-semibold group-hover:space-x-3 rtl:group-hover:space-x-reverse transition-all">
                                                <span>{t('products.readMore')}</span>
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
                        </motion.div>
                    </AnimatePresence>

                    {/* Empty State */}
                    {filteredProducts.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-16"
                        >
                            <div className="text-6xl mb-4">📦</div>
                            <p className="text-gray-500 dark:text-gray-400 text-lg">
                                {t('productsPage.noProducts')}
                            </p>
                        </motion.div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default ProductsPage;
