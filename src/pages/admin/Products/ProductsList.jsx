import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import DataTable from '../../../components/admin/DataTable';
import ConfirmDialog from '../../../components/admin/ConfirmDialog';
import ProductFormModal from './ProductFormModal';
import { getProducts, deleteProduct } from '../../../api/products';

const ProductsList = () => {
    const { t, i18n } = useTranslation();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleteDialog, setDeleteDialog] = useState({ isOpen: false, product: null });
    const [formModal, setFormModal] = useState({ isOpen: false, productId: null });

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        setLoading(true);
        const result = await getProducts();
        if (result.success) {
            setProducts(result.data);
        } else {
            console.error('Error loading products:', result.error);
        }
        setLoading(false);
    };

    const handleEdit = (product) => {
        setFormModal({ isOpen: true, productId: product.id });
    };

    const handleAdd = () => {
        setFormModal({ isOpen: true, productId: null });
    };

    const handleDelete = (product) => {
        setDeleteDialog({ isOpen: true, product });
    };

    const confirmDelete = async () => {
        const result = await deleteProduct(deleteDialog.product.id);
        if (result.success) {
            loadProducts();
        } else {
            console.error('Error deleting product:', result.error);
            alert('Failed to delete product');
        }
    };

    const columns = [
        {
            key: 'id',
            label: 'ID',
            sortable: true
        },
        {
            key: 'image_url',
            label: i18n.language === 'ar' ? 'الصورة' : 'Image',
            render: (value) => value ? (
                <img src={value} alt="Product" className="w-12 h-12 object-cover rounded-lg" />
            ) : (
                <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                </div>
            )
        },
        {
            key: i18n.language === 'ar' ? 'name_ar' : 'name_en',
            label: t('admin.products.name'),
            sortable: true,
            render: (value, row) => (
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    {row.emoji && <span className="text-xl">{row.emoji}</span>}
                    <span>{value}</span>
                </div>
            )
        },
        {
            key: i18n.language === 'ar' ? 'category_name_ar' : 'category_name_en',
            label: t('admin.products.category'),
            sortable: true
        },
        {
            key: 'specifications',
            label: 'المواصفات',
            render: (value) => {
                const specs = value || [];
                return (
                    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 rounded-full text-xs font-semibold">
                        {specs.length} مواصفة
                    </span>
                );
            }
        },
        {
            key: 'benefits',
            label: 'الفوائد',
            render: (value) => {
                const benefits = value || [];
                return (
                    <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400 rounded-full text-xs font-semibold">
                        {benefits.length} فائدة
                    </span>
                );
            }
        },
        {
            key: 'export_info',
            label: 'معلومات التصدير',
            render: (value) => {
                const info = value || [];
                return info.length > 0 ? (
                    <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 rounded-full text-xs font-semibold">
                        ✓ متوفرة
                    </span>
                ) : (
                    <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full text-xs font-semibold">
                        غير متوفرة
                    </span>
                );
            }
        },
        {
            key: 'is_featured',
            label: t('admin.products.featured'),
            render: (value) => value ? '⭐' : ''
        },
        {
            key: 'is_active',
            label: t('admin.products.status'),
            render: (value) => (
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${value ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                    {value ? t('admin.products.active') : t('admin.products.inactive')}
                </span>
            )
        }
    ];

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-dark-900 dark:text-white">
                    {i18n.language === 'ar' ? 'إدارة المنتجات' : 'Products Management'}
                </h1>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleAdd}
                    className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
                >
                    <span>{i18n.language === 'ar' ? 'إضافة منتج جديد' : 'Add New Product'}</span>
                </motion.button>
            </div>

            <div className="card-luxury dark:bg-dark-800">
                <DataTable
                    columns={columns}
                    data={products}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    loading={loading}
                    emptyMessage={t('admin.products.noProducts')}
                />
            </div>

            <ProductFormModal
                isOpen={formModal.isOpen}
                productId={formModal.productId}
                onClose={() => setFormModal({ isOpen: false, productId: null })}
                onSuccess={() => {
                    setFormModal({ isOpen: false, productId: null });
                    loadProducts();
                }}
            />

            <ConfirmDialog
                isOpen={deleteDialog.isOpen}
                onClose={() => setDeleteDialog({ isOpen: false, product: null })}
                onConfirm={confirmDelete}
                title={t('admin.products.deleteTitle')}
                message={t('admin.products.deleteMessage')}
                confirmText={t('admin.delete')}
                cancelText={t('admin.cancel')}
                type="danger"
            />
        </div>
    );
};

export default ProductsList;
