import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import DataTable from '../../../components/admin/DataTable';
import ConfirmDialog from '../../../components/admin/ConfirmDialog';
import { getMessages, deleteMessage, markMessageAsRead } from '../../../api/messages';

const MessagesList = () => {
    const { t, i18n } = useTranslation();
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleteDialog, setDeleteDialog] = useState({ isOpen: false, message: null });
    const [selectedMessage, setSelectedMessage] = useState(null);

    useEffect(() => {
        loadMessages();
    }, []);

    const loadMessages = async () => {
        setLoading(true);
        const result = await getMessages();
        if (result.success) {
            setMessages(result.data);
        } else {
            console.error('Error loading messages:', result.error);
        }
        setLoading(false);
    };

    const handleView = async (message) => {
        setSelectedMessage(message);

        // Mark as read if not already
        if (!message.is_read) {
            await markMessageAsRead(message.id);
            loadMessages(); // Reload to update the list
        }
    };

    const handleDelete = (message) => {
        setDeleteDialog({ isOpen: true, message });
    };

    const confirmDelete = async () => {
        const result = await deleteMessage(deleteDialog.message.id);
        if (result.success) {
            loadMessages();
            setDeleteDialog({ isOpen: false, message: null });
        } else {
            console.error('Error deleting message:', result.error);
            alert('Failed to delete message');
        }
    };

    const columns = [
        {
            key: 'id',
            label: 'ID',
            sortable: true
        },
        {
            key: 'name',
            label: i18n.language === 'ar' ? 'الاسم' : 'Name',
            sortable: true
        },
        {
            key: 'email',
            label: i18n.language === 'ar' ? 'البريد الإلكتروني' : 'Email',
            sortable: true
        },
        {
            key: 'phone',
            label: t('admin.messages.phone')
        },
        {
            key: 'message',
            label: t('admin.messages.message'),
            render: (value) => (
                <span className="line-clamp-2">{value}</span>
            )
        },
        {
            key: 'is_read',
            label: t('admin.messages.status'),
            render: (value) => (
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${value ? 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300' : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                    }`}>
                    {value ? t('admin.messages.read') : t('admin.messages.unread')}
                </span>
            )
        },
        {
            key: 'created_at',
            label: t('admin.messages.date'),
            sortable: true,
            render: (value) => new Date(value).toLocaleDateString(i18n.language === 'ar' ? 'ar-EG' : 'en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            })
        }
    ];

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-dark-900 dark:text-white">
                    {i18n.language === 'ar' ? 'الرسائل' : 'Messages'}
                </h1>
            </div>

            <div className="card-luxury dark:bg-dark-800">
                <DataTable
                    columns={columns}
                    data={messages}
                    onEdit={handleView}
                    onDelete={handleDelete}
                    loading={loading}
                    emptyMessage={t('admin.messages.noMessages')}
                    editLabel={t('admin.messages.view')}
                />
            </div>

            {/* Message Details Modal */}
            {selectedMessage && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white dark:bg-dark-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                    >
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-6">
                                <h2 className="text-2xl font-bold text-dark-900 dark:text-white">
                                    {t('admin.messages.messageDetails')}
                                </h2>
                                <button
                                    onClick={() => setSelectedMessage(null)}
                                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                                        {t('admin.messages.name')}
                                    </label>
                                    <p className="text-lg text-dark-900 dark:text-white">{selectedMessage.name}</p>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                                            {t('admin.messages.email')}
                                        </label>
                                        <p className="text-dark-900 dark:text-white">{selectedMessage.email}</p>
                                    </div>
                                    <div>
                                        <label className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                                            {t('admin.messages.phone')}
                                        </label>
                                        <p className="text-dark-900 dark:text-white">{selectedMessage.phone || '-'}</p>
                                    </div>
                                </div>

                                <div>
                                    <label className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                                        {t('admin.messages.message')}
                                    </label>
                                    <p className="text-dark-900 dark:text-white whitespace-pre-wrap bg-gray-50 dark:bg-dark-900 p-4 rounded-lg">
                                        {selectedMessage.message}
                                    </p>
                                </div>

                                <div>
                                    <label className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                                        {t('admin.messages.date')}
                                    </label>
                                    <p className="text-dark-900 dark:text-white">
                                        {new Date(selectedMessage.created_at).toLocaleString(i18n.language === 'ar' ? 'ar-EG' : 'en-US')}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 flex space-x-3 rtl:space-x-reverse">
                                <a
                                    href={`https://wa.me/${selectedMessage.phone?.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(t('admin.messages.replyMessage'))}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold text-center transition-colors flex items-center justify-center space-x-2 rtl:space-x-reverse"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                                    </svg>
                                    <span>{t('admin.messages.replyWhatsApp')}</span>
                                </a>
                                <a
                                    href={`mailto:${selectedMessage.email}`}
                                    className="flex-1 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-center transition-colors flex items-center justify-center space-x-2 rtl:space-x-reverse"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    <span>{t('admin.messages.replyEmail')}</span>
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}

            <ConfirmDialog
                isOpen={deleteDialog.isOpen}
                onClose={() => setDeleteDialog({ isOpen: false, message: null })}
                onConfirm={confirmDelete}
                title={t('admin.messages.deleteTitle')}
                message={t('admin.messages.deleteMessage')}
                confirmText={t('admin.delete')}
                cancelText={t('admin.cancel')}
                type="danger"
            />
        </div>
    );
};

export default MessagesList;
