import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { createCategory, updateCategory } from '../../../api/categories';
import ImageUpload from '../../../components/admin/ImageUpload';

const CategoryFormModal = ({ isOpen, onClose, category = null, onSuccess }) => {
    const { t, i18n } = useTranslation();
    const isEdit = Boolean(category);

    const [formData, setFormData] = useState({
        name_ar: '',
        name_en: '',
        slug: '',
        description_ar: '',
        description_en: '',
        image_url: '',
        emoji: '📁',
        is_active: true
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (category) {
            setFormData(category);
        } else {
            setFormData({
                name_ar: '',
                name_en: '',
                slug: '',
                description_ar: '',
                description_en: '',
                image_url: '',
                emoji: '📁',
                is_active: true
            });
        }
    }, [category]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));

        // Auto-generate slug from English name
        if (name === 'name_en') {
            const slug = value
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/^-+|-+$/g, '');
            setFormData(prev => ({ ...prev, slug }));
        }
    };

    const handleImageChange = (url) => {
        setFormData(prev => ({ ...prev, image_url: url }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const result = isEdit
            ? await updateCategory(category.id, formData)
            : await createCategory(formData);

        if (result.success) {
            onSuccess?.();
            onClose();
        } else {
            setError(result.error || 'حدث خطأ أثناء الحفظ');
        }

        setLoading(false);
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white dark:bg-dark-800 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col"
                >
                    {/* Header */}
                    <div className="sticky top-0 z-10 bg-white dark:bg-dark-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-between items-center">
                        <h2 className="text-2xl font-bold text-dark-900 dark:text-white">
                            {isEdit ? (i18n.language === 'ar' ? 'تعديل فئة' : 'Edit Category') : (i18n.language === 'ar' ? 'إضافة فئة جديدة' : 'Add New Category')}
                        </h2>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-lg transition-colors"
                        >
                            <svg className="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Body - Scrollable */}
                    <div className="flex-1 overflow-y-auto p-6">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {error && (
                                <div className="p-4 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-lg text-red-700 dark:text-red-400">
                                    {error}
                                </div>
                            )}

                            {/* Arabic Name */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    {i18n.language === 'ar' ? 'الاسم بالعربية' : 'Arabic Name'} *
                                </label>
                                <input
                                    type="text"
                                    name="name_ar"
                                    value={formData.name_ar}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-500 dark:bg-dark-700 dark:text-white"
                                    placeholder="مثال: خضروات طازجة"
                                />
                            </div>

                            {/* English Name */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    {i18n.language === 'ar' ? 'الاسم بالإنجليزية' : 'English Name'} *
                                </label>
                                <input
                                    type="text"
                                    name="name_en"
                                    value={formData.name_en}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-500 dark:bg-dark-700 dark:text-white"
                                    placeholder="Example: Fresh Vegetables"
                                />
                            </div>

                            {/* Emoji Selector */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    {i18n.language === 'ar' ? 'الرمز التعبيري' : 'Emoji'}
                                </label>
                                <div className="grid grid-cols-8 gap-2">
                                    {['📁', '🌾', '🍎', '🥬', '🥗', '🥕', '🌶️', '🥦', '🍅', '🥒', '🥭', '🥑', '🍓', '🍊', '🥝', '🍇'].map((emoji) => (
                                        <button
                                            key={emoji}
                                            type="button"
                                            onClick={() => setFormData(prev => ({ ...prev, emoji }))}
                                            className={`p-3 text-2xl rounded-lg border-2 transition-all ${formData.emoji === emoji
                                                    ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
                                                    : 'border-gray-300 dark:border-gray-600 hover:border-yellow-400 dark:hover:border-yellow-500'
                                                }`}
                                        >
                                            {emoji}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Arabic Description */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    {i18n.language === 'ar' ? 'الوصف بالعربية' : 'Arabic Description'}
                                </label>
                                <textarea
                                    name="description_ar"
                                    value={formData.description_ar}
                                    onChange={handleChange}
                                    rows={3}
                                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-500 dark:bg-dark-700 dark:text-white"
                                    placeholder="وصف الفئة بالعربية..."
                                />
                            </div>

                            {/* English Description */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    {i18n.language === 'ar' ? 'الوصف بالإنجليزية' : 'English Description'}
                                </label>
                                <textarea
                                    name="description_en"
                                    value={formData.description_en}
                                    onChange={handleChange}
                                    rows={3}
                                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-500 dark:bg-dark-700 dark:text-white"
                                    placeholder="Category description in English..."
                                />
                            </div>

                            {/* Image Upload */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    {i18n.language === 'ar' ? 'صورة الفئة' : 'Category Image'}
                                </label>
                                <ImageUpload
                                    value={formData.image_url}
                                    onChange={handleImageChange}
                                    label={i18n.language === 'ar' ? 'اسحب الصورة هنا أو أدخل رابط' : 'Drag image here or enter URL'}
                                />
                            </div>

                            {/* Active Status */}
                            <div className="flex items-center space-x-3 rtl:space-x-reverse">
                                <input
                                    type="checkbox"
                                    name="is_active"
                                    id="is_active"
                                    checked={formData.is_active}
                                    onChange={handleChange}
                                    className="w-5 h-5 text-yellow-500 border-gray-300 rounded focus:ring-yellow-500"
                                />
                                <label htmlFor="is_active" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                                    {i18n.language === 'ar' ? 'فئة نشطة' : 'Active Category'}
                                </label>
                            </div>

                            {/* Footer Buttons */}
                            <div className="flex space-x-3 rtl:space-x-reverse pt-4 border-t border-gray-200 dark:border-gray-700">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex-1 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-semibold transition-colors disabled:opacity-50"
                                >
                                    {loading ? (i18n.language === 'ar' ? 'جاري الحفظ...' : 'Saving...') : (i18n.language === 'ar' ? 'حفظ' : 'Save')}
                                </button>
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold transition-colors"
                                >
                                    {i18n.language === 'ar' ? 'إلغاء' : 'Cancel'}
                                </button>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default CategoryFormModal;
