import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { getMessages, markMessageAsRead, deleteMessage } from '../../api/messages';

const NotificationsDropdown = ({ unreadCount, onUpdate }) => {
    const { t, i18n } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        if (isOpen) {
            loadMessages();
        }
    }, [isOpen]);

    const loadMessages = async () => {
        setLoading(true);
        const result = await getMessages();
        if (result.success) {
            // Show only the latest 5 messages
            setMessages(result.data.slice(0, 5));
        }
        setLoading(false);
    };

    const handleMarkAsRead = async (id, e) => {
        e.preventDefault();
        e.stopPropagation();
        
        console.log('🔔 Marking message as read:', id);
        const result = await markMessageAsRead(id);
        console.log('🔔 Result:', result);
        
        if (result.success) {
            setMessages(prev => prev.map(msg => 
                msg.id === id ? { ...msg, is_read: true } : msg
            ));
            if (onUpdate) onUpdate();
        } else {
            console.error('Failed to mark as read:', result.error);
        }
    };

    const handleDelete = async (id, e) => {
        e.preventDefault();
        e.stopPropagation();
        
        if (confirm(t('admin.messages.confirmDelete') || 'هل أنت متأكد من حذف هذه الرسالة؟')) {
            const result = await deleteMessage(id);
            if (result.success) {
                setMessages(prev => prev.filter(msg => msg.id !== id));
                if (onUpdate) onUpdate();
            }
        }
    };

    const handleMarkAllAsRead = async () => {
        const unreadMessages = messages.filter(msg => !msg.is_read);
        for (const msg of unreadMessages) {
            await markMessageAsRead(msg.id);
        }
        setMessages(prev => prev.map(msg => ({ ...msg, is_read: true })));
        if (onUpdate) onUpdate();
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return i18n.language === 'ar' ? 'الآن' : 'Now';
        if (diffMins < 60) return i18n.language === 'ar' ? `منذ ${diffMins} دقيقة` : `${diffMins}m ago`;
        if (diffHours < 24) return i18n.language === 'ar' ? `منذ ${diffHours} ساعة` : `${diffHours}h ago`;
        if (diffDays < 7) return i18n.language === 'ar' ? `منذ ${diffDays} يوم` : `${diffDays}d ago`;
        return date.toLocaleDateString(i18n.language === 'ar' ? 'ar-EG' : 'en-US');
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-lg transition-colors"
            >
                <svg className="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 rtl:-left-1 rtl:right-auto bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                        {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                )}
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full right-0 rtl:right-auto rtl:left-0 mt-2 w-96 bg-white dark:bg-dark-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50 overflow-hidden"
                    >
                        {/* Header */}
                        <div className="px-4 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white flex items-center justify-between">
                            <h3 className="font-bold text-lg">
                                {i18n.language === 'ar' ? 'الإشعارات' : 'Notifications'}
                            </h3>
                            {messages.some(msg => !msg.is_read) && (
                                <button
                                    onClick={handleMarkAllAsRead}
                                    className="text-xs bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full transition-colors"
                                >
                                    {i18n.language === 'ar' ? 'تحديد الكل كمقروء' : 'Mark all as read'}
                                </button>
                            )}
                        </div>

                        {/* Messages List */}
                        <div className="max-h-96 overflow-y-auto">
                            {loading ? (
                                <div className="flex items-center justify-center py-8">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-500"></div>
                                </div>
                            ) : messages.length === 0 ? (
                                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                                    <svg className="w-16 h-16 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                                    </svg>
                                    <p>{i18n.language === 'ar' ? 'لا توجد رسائل' : 'No messages'}</p>
                                </div>
                            ) : (
                                messages.map((message) => (
                                    <Link
                                        key={message.id}
                                        to="/admin/messages"
                                        onClick={() => setIsOpen(false)}
                                        className={`block px-4 py-3 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors ${
                                            !message.is_read ? 'bg-yellow-50 dark:bg-yellow-900/10' : ''
                                        }`}
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <p className="font-semibold text-dark-900 dark:text-white truncate">
                                                        {message.name}
                                                    </p>
                                                    {!message.is_read && (
                                                        <span className="w-2 h-2 bg-yellow-500 rounded-full flex-shrink-0"></span>
                                                    )}
                                                </div>
                                                <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                                                    {message.message}
                                                </p>
                                                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                                                    {formatDate(message.created_at)}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-1 flex-shrink-0">
                                                {!message.is_read && (
                                                    <button
                                                        onClick={(e) => handleMarkAsRead(message.id, e)}
                                                        className="p-1.5 hover:bg-green-100 dark:hover:bg-green-900/30 rounded-lg transition-colors"
                                                        title={i18n.language === 'ar' ? 'تحديد كمقروء' : 'Mark as read'}
                                                    >
                                                        <svg className="w-4 h-4 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                        </svg>
                                                    </button>
                                                )}
                                                <button
                                                    onClick={(e) => handleDelete(message.id, e)}
                                                    className="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                                                    title={i18n.language === 'ar' ? 'حذف' : 'Delete'}
                                                >
                                                    <svg className="w-4 h-4 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    </Link>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {messages.length > 0 && (
                            <Link
                                to="/admin/messages"
                                onClick={() => setIsOpen(false)}
                                className="block px-4 py-3 text-center text-sm font-semibold text-yellow-600 dark:text-yellow-400 hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors border-t border-gray-200 dark:border-gray-700"
                            >
                                {i18n.language === 'ar' ? 'عرض جميع الرسائل' : 'View all messages'}
                            </Link>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default NotificationsDropdown;
