import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { getProduct, createProduct, updateProduct } from '../../../api/products';
import { getCategories } from '../../../api/categories';
import MediaUploader from '../../../components/admin/MediaUploader';

const ProductForm = () => {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = Boolean(id);

    const [formData, setFormData] = useState({
        name_ar: '',
        name_en: '',
        slug: '',
        category_id: '',
        emoji: '',
        description_ar: '',
        description_en: '',
        short_description_ar: '',
        short_description_en: '',
        image_url: '',
        gallery_images: [],
        gallery_videos: [],
        is_featured: false,
        is_active: true,
        specifications: [],
        benefits: [],
        export_info: []
    });

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        loadCategories();
        if (isEdit) {
            loadProduct();
        }
    }, [id]);

    const loadCategories = async () => {
        const result = await getCategories();
        if (result.success) {
            setCategories(result.data);
        }
    };

    const loadProduct = async () => {
        setLoading(true);
        const result = await getProduct(id);
        if (result.success) {
            console.log('Product data loaded:', result.data);
            
            const productData = {
                ...result.data,
                specifications: Array.isArray(result.data.specifications) ? result.data.specifications : [],
                benefits: Array.isArray(result.data.benefits) ? result.data.benefits : [],
                export_info: Array.isArray(result.data.export_info) ? result.data.export_info : [],
                gallery_images: Array.isArray(result.data.gallery_images) ? result.data.gallery_images : [],
                gallery_videos: Array.isArray(result.data.gallery_videos) ? result.data.gallery_videos : [],
                category_id: result.data.category_id || '',
                emoji: result.data.emoji || '',
                image_url: result.data.image_url || '',
                is_featured: Boolean(result.data.is_featured),
                is_active: Boolean(result.data.is_active)
            };
            
            console.log('Setting form data:', productData);
            setFormData(productData);
        } else {
            setError(result.error);
        }
        setLoading(false);
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));

        if (name === 'name_en' && !isEdit) {
            const slug = value.toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/^-|-$/g, '');
            setFormData(prev => ({ ...prev, slug }));
        }
    };

    // Specifications Management
    const addSpecification = () => {
        setFormData(prev => ({
            ...prev,
            specifications: [...prev.specifications, { key_ar: '', key_en: '', value_ar: '', value_en: '' }]
        }));
    };

    const removeSpecification = (index) => {
        setFormData(prev => ({
            ...prev,
            specifications: prev.specifications.filter((_, i) => i !== index)
        }));
    };

    const updateSpecification = (index, field, value) => {
        setFormData(prev => ({
            ...prev,
            specifications: prev.specifications.map((spec, i) =>
                i === index ? { ...spec, [field]: value } : spec
            )
        }));
    };

    // Benefits Management
    const addBenefit = () => {
        setFormData(prev => ({
            ...prev,
            benefits: [...prev.benefits, { title_ar: '', title_en: '', desc_ar: '', desc_en: '' }]
        }));
    };

    const removeBenefit = (index) => {
        setFormData(prev => ({
            ...prev,
            benefits: prev.benefits.filter((_, i) => i !== index)
        }));
    };

    const updateBenefit = (index, field, value) => {
        setFormData(prev => ({
            ...prev,
            benefits: prev.benefits.map((benefit, i) =>
                i === index ? { ...benefit, [field]: value } : benefit
            )
        }));
    };

    // Export Info Management
    const addExportInfo = () => {
        setFormData(prev => ({
            ...prev,
            export_info: [...prev.export_info, '']
        }));
    };

    const removeExportInfo = (index) => {
        setFormData(prev => ({
            ...prev,
            export_info: prev.export_info.filter((_, i) => i !== index)
        }));
    };

    const updateExportInfo = (index, value) => {
        setFormData(prev => ({
            ...prev,
            export_info: prev.export_info.map((info, i) => i === index ? value : info)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const result = isEdit
            ? await updateProduct(id, formData)
            : await createProduct(formData);

        if (result.success) {
            navigate('/admin/products');
        } else {
            setError(result.error);
        }
        setLoading(false);
    };

    if (loading && isEdit) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto"></div>
                    <p className="mt-4 text-gray-600 dark:text-gray-400">{t('common.loading')}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto">
            <div className="mb-6">
                <button
                    onClick={() => navigate('/admin/products')}
                    className="flex items-center space-x-2 rtl:space-x-reverse text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    <span>{t('admin.back')}</span>
                </button>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card-luxury dark:bg-dark-800"
            >
                <h1 className="text-2xl font-bold text-dark-900 dark:text-white mb-6">
                    {isEdit ? t('admin.products.edit') : t('admin.products.addNew')}
                </h1>

                {error && (
                    <div className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Basic Info */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-bold text-dark-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2">
                            المعلومات الأساسية
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    الاسم (عربي) *
                                </label>
                                <input
                                    type="text"
                                    name="name_ar"
                                    value={formData.name_ar}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    Name (English) *
                                </label>
                                <input
                                    type="text"
                                    name="name_en"
                                    value={formData.name_en}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    Slug
                                </label>
                                <input
                                    type="text"
                                    name="slug"
                                    value={formData.slug}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-dark-700 text-dark-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                                    readOnly={isEdit}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    الفئة *
                                </label>
                                <select
                                    name="category_id"
                                    value={formData.category_id}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                                >
                                    <option value="">-- اختر الفئة --</option>
                                    {categories.map(cat => (
                                        <option key={cat.id} value={cat.id}>
                                            {i18n.language === 'ar' ? cat.name_ar : cat.name_en}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    Emoji
                                </label>
                                <input
                                    type="text"
                                    name="emoji"
                                    value={formData.emoji}
                                    onChange={handleChange}
                                    placeholder="🌾"
                                    maxLength="2"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-2xl text-center"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    وصف قصير (عربي)
                                </label>
                                <textarea
                                    name="short_description_ar"
                                    value={formData.short_description_ar}
                                    onChange={handleChange}
                                    rows="2"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    Short Description (English)
                                </label>
                                <textarea
                                    name="short_description_en"
                                    value={formData.short_description_en}
                                    onChange={handleChange}
                                    rows="2"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    وصف كامل (عربي)
                                </label>
                                <textarea
                                    name="description_ar"
                                    value={formData.description_ar}
                                    onChange={handleChange}
                                    rows="4"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    Full Description (English)
                                </label>
                                <textarea
                                    name="description_en"
                                    value={formData.description_en}
                                    onChange={handleChange}
                                    rows="4"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                                />
                            </div>
                        </div>

                        {/* Main Product Image */}
                        <div className="space-y-2">
                            <MediaUploader
                                media={formData.image_url ? [{ 
                                    url: formData.image_url, 
                                    isUrl: true, 
                                    name: formData.image_url.split('/').pop() 
                                }] : []}
                                onChange={(media) => {
                                    const url = media.length > 0 ? media[0].url : '';
                                    setFormData(prev => ({ ...prev, image_url: url }));
                                }}
                                type="images"
                                maxFiles={1}
                                label="الصورة الرئيسية للمنتج *"
                            />
                        </div>

                        {/* Gallery Images */}
                        <div className="space-y-2">
                            <MediaUploader
                                media={(Array.isArray(formData.gallery_images) ? formData.gallery_images : []).map(url => ({ 
                                    url, 
                                    isUrl: true, 
                                    name: url.split('/').pop() 
                                }))}
                                onChange={(media) => {
                                    const urls = media.map(item => item.url);
                                    setFormData(prev => ({ ...prev, gallery_images: urls }));
                                }}
                                type="images"
                                maxFiles={10}
                                label="معرض الصور (صور إضافية)"
                            />
                        </div>

                        {/* Gallery Videos */}
                        <div className="space-y-2">
                            <MediaUploader
                                media={(Array.isArray(formData.gallery_videos) ? formData.gallery_videos : []).map(url => ({ 
                                    url, 
                                    isUrl: true, 
                                    name: url.split('/').pop(), 
                                    type: 'video/url' 
                                }))}
                                onChange={(media) => {
                                    const urls = media.map(item => item.url);
                                    setFormData(prev => ({ ...prev, gallery_videos: urls }));
                                }}
                                type="videos"
                                maxFiles={5}
                                label="معرض الفيديوهات (YouTube, Vimeo, أو روابط مباشرة)"
                            />
                        </div>
                    </div>

                    {/* Specifications */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-700 pb-2">
                            <h3 className="text-lg font-bold text-dark-900 dark:text-white">
                                المواصفات
                            </h3>
                            <button
                                type="button"
                                onClick={addSpecification}
                                className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm font-semibold"
                            >
                                + إضافة مواصفة
                            </button>
                        </div>

                        {formData.specifications.map((spec, index) => (
                            <div key={index} className="p-4 bg-gray-50 dark:bg-dark-700 rounded-lg space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                                        مواصفة #{index + 1}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => removeSpecification(index)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        حذف
                                    </button>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="المفتاح (عربي)"
                                        value={spec.key_ar}
                                        onChange={(e) => updateSpecification(index, 'key_ar', e.target.value)}
                                        className="px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Key (English)"
                                        value={spec.key_en}
                                        onChange={(e) => updateSpecification(index, 'key_en', e.target.value)}
                                        className="px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white"
                                    />
                                    <input
                                        type="text"
                                        placeholder="القيمة (عربي)"
                                        value={spec.value_ar}
                                        onChange={(e) => updateSpecification(index, 'value_ar', e.target.value)}
                                        className="px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Value (English)"
                                        value={spec.value_en}
                                        onChange={(e) => updateSpecification(index, 'value_en', e.target.value)}
                                        className="px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Benefits */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-700 pb-2">
                            <h3 className="text-lg font-bold text-dark-900 dark:text-white">
                                الفوائد
                            </h3>
                            <button
                                type="button"
                                onClick={addBenefit}
                                className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm font-semibold"
                            >
                                + إضافة فائدة
                            </button>
                        </div>

                        {formData.benefits.map((benefit, index) => (
                            <div key={index} className="p-4 bg-gray-50 dark:bg-dark-700 rounded-lg space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                                        فائدة #{index + 1}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => removeBenefit(index)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        حذف
                                    </button>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="العنوان (عربي)"
                                        value={benefit.title_ar}
                                        onChange={(e) => updateBenefit(index, 'title_ar', e.target.value)}
                                        className="px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Title (English)"
                                        value={benefit.title_en}
                                        onChange={(e) => updateBenefit(index, 'title_en', e.target.value)}
                                        className="px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white"
                                    />
                                    <textarea
                                        placeholder="الوصف (عربي)"
                                        value={benefit.desc_ar}
                                        onChange={(e) => updateBenefit(index, 'desc_ar', e.target.value)}
                                        rows="2"
                                        className="px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white"
                                    />
                                    <textarea
                                        placeholder="Description (English)"
                                        value={benefit.desc_en}
                                        onChange={(e) => updateBenefit(index, 'desc_en', e.target.value)}
                                        rows="2"
                                        className="px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Export Info */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-700 pb-2">
                            <h3 className="text-lg font-bold text-dark-900 dark:text-white">
                                معلومات التصدير
                            </h3>
                            <button
                                type="button"
                                onClick={addExportInfo}
                                className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm font-semibold"
                            >
                                + إضافة معلومة
                            </button>
                        </div>

                        {formData.export_info.map((info, index) => (
                            <div key={index} className="flex gap-3">
                                <input
                                    type="text"
                                    placeholder="معلومة التصدير"
                                    value={info}
                                    onChange={(e) => updateExportInfo(index, e.target.value)}
                                    className="flex-1 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white focus:ring-2 focus:ring-yellow-500"
                                />
                                <button
                                    type="button"
                                    onClick={() => removeExportInfo(index)}
                                    className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg"
                                >
                                    حذف
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Checkboxes */}
                    <div className="flex space-x-6 rtl:space-x-reverse">
                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                name="is_featured"
                                id="is_featured"
                                checked={formData.is_featured}
                                onChange={handleChange}
                                className="w-5 h-5 text-yellow-500 border-gray-300 rounded focus:ring-yellow-500"
                            />
                            <label htmlFor="is_featured" className="mr-2 rtl:ml-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                                منتج مميز
                            </label>
                        </div>
                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                name="is_active"
                                id="is_active"
                                checked={formData.is_active}
                                onChange={handleChange}
                                className="w-5 h-5 text-yellow-500 border-gray-300 rounded focus:ring-yellow-500"
                            />
                            <label htmlFor="is_active" className="mr-2 rtl:ml-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                                نشط
                            </label>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex space-x-4 rtl:space-x-reverse pt-4 border-t border-gray-200 dark:border-gray-700">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'جاري الحفظ...' : 'حفظ'}
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate('/admin/products')}
                            className="px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold transition-colors"
                        >
                            إلغاء
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default ProductForm;
