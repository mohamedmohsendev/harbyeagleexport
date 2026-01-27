import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { getProducts } from '../api/products';

const Products = () => {
    const { t, i18n } = useTranslation();
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1
    });
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        setLoading(true);
        const result = await getProducts();
        if (result.success) {
            // Filter for featured AND active products only
            const featuredActiveProducts = result.data.filter(p => p.is_featured && p.is_active);
            setProducts(featuredActiveProducts);

            // Extract unique categories from products using Map to deduplicate by ID
            const categoryMap = new Map();
            featuredActiveProducts.forEach(p => {
                if (!categoryMap.has(p.category_id)) {
                    categoryMap.set(p.category_id, {
                        id: p.category_id,
                        name_ar: p.category_name_ar,
                        name_en: p.category_name_en,
                        emoji: p.emoji
                    });
                }
            });
            const uniqueCategories = Array.from(categoryMap.values());

            setCategories([
                { key: 'all', label: t('products.viewAll'), icon: '📦' },
                ...uniqueCategories.map(cat => ({
                    key: cat.id,
                    label: i18n.language === 'ar' ? cat.name_ar : cat.name_en,
                    icon: cat.emoji || '📦'
                }))
            ]);
        }
        setLoading(false);
    };

    const filteredProducts = selectedCategory === 'all'
        ? products
        : products.filter(p => p.category_id == selectedCategory);

    return (
        <section id="products" className="section-padding bg-gray-50 dark:bg-dark-800 transition-colors duration-300 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 luxury-pattern-dark opacity-30" />

            <div className="container-custom relative z-10">
                {/* Section Header */}
                <motion.div
                    ref={ref}
                    initial={{ y: 50, opacity: 0 }}
                    animate={inView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
                    className="text-center max-w-3xl mx-auto mb-12"
                >
                    <p className="text-yellow-600 dark:text-yellow-400 font-semibold mb-4 uppercase tracking-wider">
                        {t('products.subtitle')}
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-dark-900 dark:text-white">
                        {t('products.title')}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 text-lg">
                        {t('products.description')}
                    </p>
                </motion.div>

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
                                : 'bg-white dark:bg-dark-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-700 border-2 border-gray-200 dark:border-gray-700'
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
                                        className="card-luxury dark:bg-gradient-to-br dark:from-dark-800 dark:to-dark-900 group cursor-pointer border-2 border-transparent hover:border-yellow-500/50 transition-all relative overflow-hidden h-full"
                                    >
                                        {/* Product Image */}
                                        <div className="aspect-square bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/10 dark:to-yellow-800/10 rounded-xl mb-4 overflow-hidden relative">
                                            <img
                                                src={product.image_url}
                                                alt={i18n.language === 'ar' ? product.name_ar : product.name_en}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                onError={(e) => {
                                                    e.target.onerror = null; // Prevent infinite loop
                                                    e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect width="400" height="400" fill="%23f3f4f6"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="48" fill="%239ca3af"%3E📦%3C/text%3E%3C/svg%3E';
                                                }}
                                            />
                                            {/* Gold Overlay on Hover */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-yellow-600/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                            {/* Emoji Badge */}
                                            <div className="absolute top-3 right-3 rtl:right-auto rtl:left-3 w-12 h-12 bg-white/90 dark:bg-dark-900/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                                                <span className="text-2xl">{product.emoji}</span>
                                            </div>

                                            {/* Featured Badge - Bottom Left */}
                                            {product.is_featured && (
                                                <div className="absolute bottom-3 left-3 rtl:left-auto rtl:right-3 px-3 py-1 bg-yellow-500 text-white rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
                                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                    </svg>
                                                    <span>مميز</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Product Name */}
                                        <h3 className="text-xl font-bold text-dark-900 dark:text-white mb-2 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">
                                            {i18n.language === 'ar' ? product.name_ar : product.name_en}
                                        </h3>

                                        {/* Category Badge */}
                                        <div className="inline-block px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-full text-sm font-semibold mb-4">
                                            {i18n.language === 'ar' ? product.category_name_ar : product.category_name_en}
                                        </div>

                                        {/* View Details */}
                                        <div className="flex items-center space-x-2 rtl:space-x-reverse text-yellow-600 dark:text-yellow-400 font-semibold group-hover:space-x-3 rtl:group-hover:space-x-reverse transition-all">
                                            <span>{t('products.readMore')}</span>
                                            <svg className="w-5 h-5 group-hover:translate-x-2 rtl:group-hover:-translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </div>

                                        {/* Hover Effect - Gold Line */}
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
                        <p className="text-gray-500 dark:text-gray-400 text-lg">No products found in this category</p>
                    </motion.div>
                )}
            </div>
        </section>
    );
};

export default Products;
