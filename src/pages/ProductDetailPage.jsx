import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import PageHeader from '../components/shared/PageHeader';
import MediaSlider from '../components/shared/MediaSlider';
import { getProductById } from '../api/products';

const ProductDetailPage = () => {
    const { productId } = useParams();
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadProduct();
    }, [productId]);

    const loadProduct = async () => {
        try {
            setLoading(true);
            const result = await getProductById(productId);
            if (result.success) {
                setProduct(result.data);
            } else {
                setError(result.error);
            }
        } catch (err) {
            setError('حدث خطأ في تحميل المنتج');
        } finally {
            setLoading(false);
        }
    };

    const handleRequestQuote = () => {
        navigate('/');
        setTimeout(() => {
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white dark:bg-dark-900">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-yellow-500 mx-auto"></div>
                    <p className="mt-4 text-gray-600 dark:text-gray-400">{t('common.loading')}</p>
                </div>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white dark:bg-dark-900">
                <div className="text-center">
                    <div className="text-6xl mb-4">😔</div>
                    <h2 className="text-2xl font-bold text-dark-900 dark:text-white mb-2">
                        {t('common.error')}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">{error || 'المنتج غير موجود'}</p>
                    <Link to="/products" className="btn-primary inline-block">
                        {t('productDetail.backToProducts')}
                    </Link>
                </div>
            </div>
        );
    }

    const productName = i18n.language === 'ar' ? product.name_ar : product.name_en;
    const shortDescription = i18n.language === 'ar' ? product.short_description_ar : product.short_description_en;
    const fullDescription = i18n.language === 'ar' ? product.description_ar : product.description_en;
    const specifications = Array.isArray(product.specifications) ? product.specifications : [];
    const benefits = Array.isArray(product.benefits) ? product.benefits : [];
    const exportInfo = Array.isArray(product.export_info) ? product.export_info : [];

    // Prepare gallery media - ensure they are arrays
    const galleryImages = Array.isArray(product.gallery_images) && product.gallery_images.length > 0 
        ? product.gallery_images 
        : (product.image_url ? [product.image_url] : []);
    const galleryVideos = Array.isArray(product.gallery_videos) ? product.gallery_videos : [];

    // Debug logging
    console.log('🖼️ ProductDetailPage - Product data:', {
        id: product.id,
        name: productName,
        gallery_images: product.gallery_images,
        gallery_videos: product.gallery_videos,
        galleryImages,
        galleryVideos
    });

    return (
        <div className="min-h-screen bg-white dark:bg-dark-900 transition-colors duration-300">
            <PageHeader
                title={productName}
                subtitle={shortDescription || t('productDetail.subtitle')}
                description={shortDescription}
                backgroundImage={product.image_url}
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
                                images={galleryImages}
                                videos={galleryVideos}
                                productName={productName}
                                isFeatured={product.is_featured}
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
                            {product.category_name && (
                                <div className="inline-block px-4 py-2 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-full text-sm font-semibold mb-4">
                                    {i18n.language === 'ar' ? product.category_name.ar : product.category_name.en}
                                </div>
                            )}

                            <h1 className="text-4xl font-bold mb-6 text-dark-900 dark:text-white">
                                {productName}
                            </h1>

                            {fullDescription && (
                                <div className="prose prose-lg dark:prose-invert max-w-none mb-8">
                                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                        {fullDescription}
                                    </p>
                                </div>
                            )}

                            {/* Specifications */}
                            {specifications.length > 0 && (
                                <div className="card-luxury dark:bg-dark-800 mb-6">
                                    <h3 className="text-2xl font-bold mb-4 text-dark-900 dark:text-white">
                                        {t('productDetail.specifications')}
                                    </h3>
                                    <ul className="space-y-3">
                                        {specifications.map((spec, index) => (
                                            <li key={index} className="flex items-start space-x-3 rtl:space-x-reverse">
                                                <svg className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                                <div>
                                                    <span className="font-semibold text-dark-900 dark:text-white">
                                                        {i18n.language === 'ar' ? spec.key_ar : spec.key_en}:{' '}
                                                    </span>
                                                    <span className="text-gray-600 dark:text-gray-300">
                                                        {i18n.language === 'ar' ? spec.value_ar : spec.value_en}
                                                    </span>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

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
            {benefits.length > 0 && (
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
                            {benefits.map((benefit, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="card-luxury dark:bg-dark-900 text-center"
                                >
                                    <div className="text-5xl mb-4">
                                        {index === 0 ? '✓' : index === 1 ? '🌟' : '🚀'}
                                    </div>
                                    <h3 className="text-xl font-bold mb-3 text-dark-900 dark:text-white">
                                        {i18n.language === 'ar' ? benefit.title_ar : benefit.title_en}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-300">
                                        {i18n.language === 'ar' ? benefit.desc_ar : benefit.desc_en}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Export Information */}
            {exportInfo.length > 0 && (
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
                                {exportInfo.map((info, idx) => (
                                    <p key={idx}>• {info}</p>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </section>
            )}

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
