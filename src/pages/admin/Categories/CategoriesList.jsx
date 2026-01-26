import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import DataTable from '../../../components/admin/DataTable';
import ConfirmDialog from '../../../components/admin/ConfirmDialog';
import CategoryFormModal from './CategoryFormModal';
import { getCategories, deleteCategory } from '../../../api/categories';

const CategoriesList = () => {
    const { t, i18n } = useTranslation();
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleteDialog, setDeleteDialog] = useState({ isOpen: false, category: null });
    const [formModal, setFormModal] = useState({ isOpen: false, category: null });

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        setLoading(true);
        const result = await getCategories();
        if (result.success) {
            setCategories(result.data);
        } else {
            console.error('Error loading categories:', result.error);
        }
        setLoading(false);
    };

    const handleEdit = (category) => {
        setFormModal({ isOpen: true, category });
    };

    const handleAdd = () => {
        setFormModal({ isOpen: true, category: null });
    };

    const handleDelete = (category) => {
        setDeleteDialog({ isOpen: true, category });
    };

    const confirmDelete = async () => {
        const result = await deleteCategory(deleteDialog.category.id);
        if (result.success) {
            loadCategories();
        } else {
            console.error('Error deleting category:', result.error);
            alert('Failed to delete category');
        }
    };

    const columns = [
        {
            key: 'id',
            label: 'ID',
            sortable: true
        },
        {
            key: 'name_ar',
            label: i18n.language === 'ar' ? 'الاسم بالعربية' : 'Arabic Name',
            sortable: true
        },
        {
            key: 'name_en',
            label: i18n.language === 'ar' ? 'الاسم بالإنجليزية' : 'English Name',
            sortable: true
        },
        {
            key: 'slug',
            label: i18n.language === 'ar' ? 'الرابط' : 'Slug',
            sortable: true
        },
        {
            key: 'is_active',
            label: i18n.language === 'ar' ? 'الحالة' : 'Status',
            render: (value) => (
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${value ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'}`}>
                    {value ? (i18n.language === 'ar' ? 'نشط' : 'Active') : (i18n.language === 'ar' ? 'غير نشط' : 'Inactive')}
                </span>
            )
        },
        {
            key: 'created_at',
            label: i18n.language === 'ar' ? 'تاريخ الإنشاء' : 'Created Date',
            render: (value) => new Date(value).toLocaleDateString(i18n.language === 'ar' ? 'ar-EG' : 'en-US')
        }
    ];

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-dark-900 dark:text-white">
                    {i18n.language === 'ar' ? 'إدارة الفئات' : 'Categories Management'}
                </h1>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleAdd}
                    className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
                >
                    <span>{i18n.language === 'ar' ? 'إضافة فئة جديدة' : 'Add New Category'}</span>
                </motion.button>
            </div>

            <div className="card-luxury dark:bg-dark-800">
                <DataTable
                    columns={columns}
                    data={categories}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    loading={loading}
                    emptyMessage={t('admin.categories.noCategories')}
                />
            </div>

            <ConfirmDialog
                isOpen={deleteDialog.isOpen}
                onClose={() => setDeleteDialog({ isOpen: false, category: null })}
                onConfirm={confirmDelete}
                title={t('admin.categories.deleteTitle')}
                message={t('admin.categories.deleteMessage')}
                confirmText={t('admin.delete')}
                cancelText={t('admin.cancel')}
                type="danger"
            />

            {/* Category Form Modal */}
            <CategoryFormModal
                isOpen={formModal.isOpen}
                onClose={() => setFormModal({ isOpen: false, category: null })}
                category={formModal.category}
                onSuccess={loadCategories}
            />
        </div>
    );
};

export default CategoriesList;
