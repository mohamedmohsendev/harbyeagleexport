import { Routes, Route, Link, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/authContext';
import CategoriesList from './Categories/CategoriesList';
import CategoryForm from './Categories/CategoryForm';
import ProductsList from './Products/ProductsList';
import ProductForm from './Products/ProductForm';
import MessagesList from './Messages/MessagesList';
import Settings from './Settings/Settings';
import { getUnreadCount } from '../../api/messages';
import { getProducts } from '../../api/products';
import { getCategories } from '../../api/categories';
import { getVisitorStats } from '../../api/visits';

// Dashboard Pages (we'll create simple placeholders)
const DashboardHome = () => {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const [stats, setStats] = useState([
        { label: 'المنتجات', value: '0', icon: '📦', color: 'from-blue-500 to-blue-600' },
        { label: 'الفئات', value: '0', icon: '📁', color: 'from-green-500 to-green-600' },
        { label: 'الرسائل', value: '0', icon: '📧', color: 'from-yellow-500 to-yellow-600' },
        { label: 'الزوار', value: '0', icon: '👥', color: 'from-purple-500 to-purple-600' }
    ]);

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        const [productsResult, categoriesResult, messagesResult, visitorsResult] = await Promise.all([
            getProducts(),
            getCategories(),
            getUnreadCount(),
            getVisitorStats()
        ]);

        setStats([
            { label: 'المنتجات', value: productsResult.success ? productsResult.data.length.toString() : '0', icon: '📦', color: 'from-blue-500 to-blue-600' },
            { label: 'الفئات', value: categoriesResult.success ? categoriesResult.data.length.toString() : '0', icon: '📁', color: 'from-green-500 to-green-600' },
            { label: 'الرسائل', value: messagesResult.success ? messagesResult.count.toString() : '0', icon: '📧', color: 'from-yellow-500 to-yellow-600' },
            { label: 'الزوار', value: visitorsResult.success ? visitorsResult.data.total.toString() : '0', icon: '👥', color: 'from-purple-500 to-purple-600' }
        ]);
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8 text-dark-900 dark:text-white">
                {i18n.language === 'ar' ? 'مرحباً بك في لوحة التحكم' : 'Welcome to Dashboard'}
            </h1>

            {/* Stats Grid - 4 Columns */}
            <div className="grid grid-cols-4 gap-4 mb-8">
                {stats.map((stat, index) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="card-luxury dark:bg-dark-800 relative overflow-hidden"
                    >
                        <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-10 rounded-full -mr-12 -mt-12`}></div>
                        <div className="relative">
                            <div className="text-4xl mb-2">{stat.icon}</div>
                            <div className="text-3xl font-bold text-dark-900 dark:text-white mb-1">{stat.value}</div>
                            <div className="text-gray-700 dark:text-gray-300">{stat.label}</div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Recent Activity */}
            <div className="grid lg:grid-cols-2 gap-6">
                <div className="card-luxury dark:bg-dark-800">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-dark-900 dark:text-white">
                            {i18n.language === 'ar' ? 'الرسائل الأخيرة' : 'Recent Messages'}
                        </h2>
                        <Link to="/admin/messages" className="text-yellow-600 dark:text-yellow-400 hover:underline text-sm font-semibold">
                            {i18n.language === 'ar' ? 'عرض الكل' : 'View All'}
                        </Link>
                    </div>
                    <div className="text-center py-8">
                        <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <p className="text-gray-600 dark:text-gray-400">
                            {i18n.language === 'ar' ? 'اضغط "عرض الكل" لرؤية الرسائل' : 'Click "View All" to see messages'}
                        </p>
                    </div>
                </div>

                <div className="p-6 bg-white dark:bg-dark-800 rounded-xl shadow-md">
                    <h2 className="text-xl font-bold mb-4 text-dark-900 dark:text-white">
                        {i18n.language === 'ar' ? 'إجراءات سريعة' : 'Quick Actions'}
                    </h2>
                    <div className="grid grid-cols-2 gap-3">
                        <button
                            onClick={() => navigate('/admin/products/new')}
                            className="p-4 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg hover:bg-yellow-200 dark:hover:bg-yellow-900/50 transition-colors"
                        >
                            <div className="text-2xl mb-2">➕</div>
                            <div className="text-sm font-semibold text-dark-900 dark:text-white">{i18n.language === 'ar' ? 'إضافة منتج' : 'Add Product'}</div>
                        </button>
                        <button
                            onClick={() => navigate('/admin/categories/new')}
                            className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
                        >
                            <div className="text-2xl mb-2">📝</div>
                            <div className="text-sm font-semibold text-dark-900 dark:text-white">{i18n.language === 'ar' ? 'إضافة فئة' : 'Add Category'}</div>
                        </button>
                        <button
                            onClick={() => navigate('/admin/messages')}
                            className="p-4 bg-green-100 dark:bg-green-900/30 rounded-lg hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors"
                        >
                            <div className="text-2xl mb-2">📧</div>
                            <div className="text-sm font-semibold text-dark-900 dark:text-white">{i18n.language === 'ar' ? 'عرض الرسائل' : 'View Messages'}</div>
                        </button>
                        <button
                            onClick={() => navigate('/admin/settings')}
                            className="p-4 bg-purple-100 dark:bg-purple-900/30 rounded-lg hover:bg-purple-200 dark:hover:bg-purple-900/50 transition-colors"
                        >
                            <div className="text-2xl mb-2">⚙️</div>
                            <div className="text-sm font-semibold text-dark-900 dark:text-white">{i18n.language === 'ar' ? 'الإعدادات' : 'Settings'}</div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const AdminDashboard = () => {
    const { t, i18n } = useTranslation();
    const { user, logout } = useAuth();
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [unreadCount, setUnreadCount] = useState(0);
    const [darkMode, setDarkMode] = useState(localStorage.getItem('darkMode') === 'true');
    const [previousUnreadCount, setPreviousUnreadCount] = useState(0);

    // Load unread messages count
    useEffect(() => {
        loadUnreadCount();
        const interval = setInterval(loadUnreadCount, 30000); // Check every 30 seconds
        return () => clearInterval(interval);
    }, []);

    const loadUnreadCount = async () => {
        const result = await getUnreadCount();
        if (result.success) {
            const newCount = result.count;
            // Play sound if count increased
            if (newCount > previousUnreadCount && previousUnreadCount > 0) {
                playNotificationSound();
            }
            setPreviousUnreadCount(newCount);
            setUnreadCount(newCount);
        }
    };

    const playNotificationSound = () => {
        const notificationsMuted = localStorage.getItem('notificationsMuted') === 'true';
        if (!notificationsMuted) {
            const audio = new Audio('/sounds/notification.wav');
            audio.play().catch(err => console.log('Could not play notification sound:', err));
        }
    };

    const toggleDarkMode = () => {
        const newDarkMode = !darkMode;
        setDarkMode(newDarkMode);
        localStorage.setItem('darkMode', newDarkMode.toString());
        if (newDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        // Trigger storage event for Settings page sync
        window.dispatchEvent(new Event('storage'));
    };

    const menuItems = [
        { path: '/admin', label: i18n.language === 'ar' ? 'لوحة التحكم' : 'Dashboard', icon: '🏠' },
        { path: '/admin/categories', label: i18n.language === 'ar' ? 'الفئات' : 'Categories', icon: '📁' },
        { path: '/admin/products', label: i18n.language === 'ar' ? 'المنتجات' : 'Products', icon: '📦' },
        { path: '/admin/messages', label: i18n.language === 'ar' ? 'الرسائل' : 'Messages', icon: '📧' },
        { path: '/admin/settings', label: i18n.language === 'ar' ? 'الإعدادات' : 'Settings', icon: '⚙️' }
    ];

    const handleLogout = () => {
        logout();
    };

    return (
        <div className={`min-h-screen bg-gray-50 dark:bg-dark-900 flex ${i18n.language === 'ar' ? 'flex-row-reverse' : ''}`}>
            {/* Sidebar */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.aside
                        initial={{ x: i18n.language === 'ar' ? 300 : -300 }}
                        animate={{ x: 0 }}
                        exit={{ x: i18n.language === 'ar' ? 300 : -300 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className={`w-64 bg-white dark:bg-dark-800 ${i18n.language === 'ar' ? 'border-l' : 'border-r'} border-gray-200 dark:border-gray-700 fixed ${i18n.language === 'ar' ? 'right-0' : 'left-0'} h-full z-30`}
                    >
                        {/* Logo */}
                        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3 rtl:space-x-reverse">
                                    <img
                                        src="/images/harby_eagle_logo.png"
                                        alt="Harpy Eagle"
                                        className="w-10 h-10 rounded-lg object-cover"
                                    />
                                    <span className="font-black text-2xl bg-gradient-to-r from-yellow-500 via-yellow-600 to-yellow-700 bg-clip-text text-transparent drop-shadow-lg">
                                        لوحة التحكم
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Menu */}
                        <nav className="p-4">
                            <ul className="space-y-2">
                                {menuItems.map((item) => {
                                    const isActive = location.pathname === item.path;
                                    return (
                                        <li key={item.path}>
                                            <Link
                                                to={item.path}
                                                className={`flex items-center space-x-3 rtl:space-x-reverse px-4 py-3 rounded-lg transition-colors ${isActive
                                                    ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 font-semibold'
                                                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-700'
                                                    }`}
                                            >
                                                <span className="text-xl">{item.icon}</span>
                                                <span>{item.label}</span>
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </nav>

                        {/* User Info */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-700">
                            <div className="flex flex-col items-center justify-center mb-3">
                                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center text-white font-bold text-lg mb-2 shadow-lg">
                                    {user?.name?.charAt(0)?.toUpperCase() || 'A'}
                                </div>
                                <div className="text-center">
                                    <div className="font-semibold text-dark-900 dark:text-white">{user?.name || 'Admin'}</div>
                                    <div className="mt-1">
                                        <span className="text-sm font-bold bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 bg-clip-text text-transparent">
                                            {user?.role || 'Administrator'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="w-full px-4 py-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors text-sm font-semibold"
                            >
                                {i18n.language === 'ar' ? 'تسجيل الخروج' : 'Logout'}
                            </button>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <div className={`flex-1 ${sidebarOpen ? (i18n.language === 'ar' ? 'mr-64' : 'ml-64') : (i18n.language === 'ar' ? 'mr-0' : 'ml-0')} transition-all duration-300`}>
                {/* Top Bar */}
                <header className="bg-white dark:bg-dark-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 sticky top-0 z-20">
                    <div className="flex items-center justify-between">
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-lg transition-colors"
                        >
                            <svg className="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>

                        <div className="flex items-center space-x-4 rtl:space-x-reverse">
                            {/* Notifications */}
                            <Link
                                to="/admin/messages"
                                className="relative p-2 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-lg transition-colors"
                                onClick={loadUnreadCount}
                            >
                                <svg className="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                </svg>
                                {unreadCount > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                        {unreadCount > 9 ? '9+' : unreadCount}
                                    </span>
                                )}
                            </Link>

                            {/* Dark Mode Toggle */}
                            <button
                                onClick={toggleDarkMode}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-lg transition-colors"
                                title={darkMode ? 'الوضع النهاري' : 'الوضع الليلي'}
                            >
                                {darkMode ? (
                                    <svg className="w-6 h-6 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                                    </svg>
                                ) : (
                                    <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                                    </svg>
                                )}
                            </button>
                            {/* Language Switcher */}
                            <button
                                onClick={() => i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar')}
                                className="px-4 py-2 bg-gray-100 dark:bg-dark-700 rounded-lg hover:bg-gray-200 dark:hover:bg-dark-600 transition-colors text-sm font-semibold text-gray-700 dark:text-gray-300"
                            >
                                {i18n.language === 'ar' ? 'EN' : 'AR'}
                            </button>

                            {/* View Site */}
                            <Link
                                to="/"
                                className="px-4 py-2 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-lg hover:bg-yellow-200 dark:hover:bg-yellow-900/50 transition-colors text-sm font-semibold"
                            >
                                {t('admin.viewSite')}
                            </Link>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-6">
                    <Routes>
                        <Route index element={<DashboardHome />} />
                        <Route path="categories" element={<CategoriesList />} />
                        <Route path="categories/new" element={<CategoryForm />} />
                        <Route path="categories/edit/:id" element={<CategoryForm />} />
                        <Route path="products" element={<ProductsList />} />
                        <Route path="products/new" element={<ProductForm />} />
                        <Route path="products/edit/:id" element={<ProductForm />} />
                        <Route path="messages" element={<MessagesList />} />
                        <Route path="services" element={<div className="card-luxury dark:bg-dark-800"><h2 className="text-2xl font-bold text-dark-900 dark:text-white">{t('admin.menu.services')}</h2><p className="text-gray-600 dark:text-gray-400 mt-4">Services management coming soon...</p></div>} />
                        <Route path="messages" element={<div className="card-luxury dark:bg-dark-800"><h2 className="text-2xl font-bold text-dark-900 dark:text-white">{t('admin.menu.messages')}</h2><p className="text-gray-600 dark:text-gray-400 mt-4">Messages management coming soon...</p></div>} />
                        <Route path="settings" element={<Settings />} />
                        <Route path="*" element={<Navigate to="/admin" replace />} />
                    </Routes>
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;
