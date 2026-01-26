import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const ProductSpecifications = ({ specifications = [], onChange }) => {
    const { t } = useTranslation();
    const [specs, setSpecs] = useState(specifications);

    const addSpecification = () => {
        const newSpec = {
            key_ar: '',
            key_en: '',
            value_ar: '',
            value_en: ''
        };
        const newSpecs = [...specs, newSpec];
        setSpecs(newSpecs);
        onChange(newSpecs);
    };

    const removeSpecification = (index) => {
        const newSpecs = specs.filter((_, i) => i !== index);
        setSpecs(newSpecs);
        onChange(newSpecs);
    };

    const updateSpecification = (index, field, value) => {
        const newSpecs = [...specs];
        newSpecs[index][field] = value;
        setSpecs(newSpecs);
        onChange(newSpecs);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <label className="block text-sm font-semibold text-dark-900 dark:text-white">
                    {t('admin.products.specifications')}
                </label>
                <button
                    type="button"
                    onClick={addSpecification}
                    className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors text-sm font-semibold"
                >
                    + {t('admin.products.addSpecification')}
                </button>
            </div>

            <div className="space-y-4">
                {specs.length === 0 ? (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                        {t('admin.products.noSpecifications')}
                    </div>
                ) : (
                    specs.map((spec, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-4 bg-gray-50 dark:bg-dark-900 rounded-lg border border-gray-200 dark:border-gray-700"
                        >
                            <div className="flex justify-between items-start mb-3">
                                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                                    {t('admin.products.specification')} #{index + 1}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => removeSpecification(index)}
                                    className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 transition-colors"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                </button>
                            </div>

                            <div className="grid md:grid-cols-2 gap-3">
                                <div>
                                    <input
                                        type="text"
                                        value={spec.key_ar}
                                        onChange={(e) => updateSpecification(index, 'key_ar', e.target.value)}
                                        placeholder={t('admin.products.keyAr')}
                                        className="w-full px-3 py-2 bg-white dark:bg-dark-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/50 text-dark-900 dark:text-white text-sm"
                                    />
                                </div>
                                <div>
                                    <input
                                        type="text"
                                        value={spec.key_en}
                                        onChange={(e) => updateSpecification(index, 'key_en', e.target.value)}
                                        placeholder={t('admin.products.keyEn')}
                                        className="w-full px-3 py-2 bg-white dark:bg-dark-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/50 text-dark-900 dark:text-white text-sm"
                                    />
                                </div>
                                <div>
                                    <input
                                        type="text"
                                        value={spec.value_ar}
                                        onChange={(e) => updateSpecification(index, 'value_ar', e.target.value)}
                                        placeholder={t('admin.products.valueAr')}
                                        className="w-full px-3 py-2 bg-white dark:bg-dark-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/50 text-dark-900 dark:text-white text-sm"
                                    />
                                </div>
                                <div>
                                    <input
                                        type="text"
                                        value={spec.value_en}
                                        onChange={(e) => updateSpecification(index, 'value_en', e.target.value)}
                                        placeholder={t('admin.products.valueEn')}
                                        className="w-full px-3 py-2 bg-white dark:bg-dark-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/50 text-dark-900 dark:text-white text-sm"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ProductSpecifications;
