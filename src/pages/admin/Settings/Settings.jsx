import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const Settings = () => {
    const { t, i18n } = useTranslation();

    // Load settings from localStorage
    const [settings, setSettings] = useState({
        fontSize: localStorage.getItem('fontSize') || 'medium',
        darkMode: localStorage.getItem('darkMode') === 'true',
        language: localStorage.getItem('language') || 'ar',
        notificationsMuted: localStorage.getItem('notificationsMuted') === 'true'
    });

    // Apply settings on mount and when they change
    useEffect(() => {
        // Apply font size
        document.documentElement.classList.remove('text-sm', 'text-base', 'text-lg');
        if (settings.fontSize === 'small') {
            document.documentElement.classList.add('text-sm');
        } else if (settings.fontSize === 'large') {
            document.documentElement.classList.add('text-lg');
        }

        // Apply dark mode
        if (settings.darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }

        // Apply language
        i18n.changeLanguage(settings.language);
        document.documentElement.dir = settings.language === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = settings.language;

        // Save to localStorage
        localStorage.setItem('fontSize', settings.fontSize);
        localStorage.setItem('darkMode', settings.darkMode.toString());
        localStorage.setItem('language', settings.language);
        localStorage.setItem('notificationsMuted', settings.notificationsMuted.toString());
    }, [settings, i18n]);

    const handleFontSizeChange = (size) => {
        setSettings(prev => ({ ...prev, fontSize: size }));
    };

    const handleDarkModeToggle = () => {
        setSettings(prev => ({ ...prev, darkMode: !prev.darkMode }));
    };

    const handleLanguageChange = (lang) => {
        setSettings(prev => ({ ...prev, language: lang }));
    };

    const handleNotificationToggle = () => {
        setSettings(prev => ({ ...prev, notificationsMuted: !prev.notificationsMuted }));
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-dark-900 dark:text-white">
                {i18n.language === 'ar' ? 'الإعدادات' : 'Settings'}
            </h1>

            <div className="space-y-6">
                {/* Font Size */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="card-luxury dark:bg-dark-800"
                >
                    <h2 className="text-xl font-bold mb-4 text-dark-900 dark:text-white flex items-center">
                        <span className="text-2xl ml-3 rtl:ml-0 rtl:mr-3">🔤</span>
                        {i18n.language === 'ar' ? 'حجم النص' : 'Font Size'}
                    </h2>
                    <div className="flex gap-3">
                        <button
                            onClick={() => handleFontSizeChange('small')}
                            className={`flex-1 px-6 py-4 rounded-lg font-semibold transition-all ${settings.fontSize === 'small'
                                ? 'bg-yellow-500 text-white shadow-lg'
                                : 'bg-gray-100 dark:bg-dark-700 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-dark-600'
                                }`}
                        >
                            <div className="text-sm">صغير</div>
                            <div className="text-xs mt-1 opacity-75">Small</div>
                        </button>
                        <button
                            onClick={() => handleFontSizeChange('medium')}
                            className={`flex-1 px-6 py-4 rounded-lg font-semibold transition-all ${settings.fontSize === 'medium'
                                ? 'bg-yellow-500 text-white shadow-lg'
                                : 'bg-gray-100 dark:bg-dark-700 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-dark-600'
                                }`}
                        >
                            <div className="text-base">متوسط</div>
                            <div className="text-xs mt-1 opacity-75">Medium</div>
                        </button>
                        <button
                            onClick={() => handleFontSizeChange('large')}
                            className={`flex-1 px-6 py-4 rounded-lg font-semibold transition-all ${settings.fontSize === 'large'
                                ? 'bg-yellow-500 text-white shadow-lg'
                                : 'bg-gray-100 dark:bg-dark-700 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-dark-600'
                                }`}
                        >
                            <div className="text-lg">كبير</div>
                            <div className="text-xs mt-1 opacity-75">Large</div>
                        </button>
                    </div>
                </motion.div>

                {/* Dark Mode */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="card-luxury dark:bg-dark-800"
                >
                    <div className="flex justify-between items-center">
                        <div>
                            <h2 className="text-xl font-bold text-dark-900 dark:text-white flex items-center">
                                <span className="text-2xl ml-3 rtl:ml-0 rtl:mr-3">
                                    {settings.darkMode ? '🌙' : '☀️'}
                                </span>
                                {i18n.language === 'ar' ? 'الوضع الليلي' : 'Dark Mode'}
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400 mt-1">
                                {settings.darkMode ? (i18n.language === 'ar' ? 'مفعّل' : 'Enabled') : (i18n.language === 'ar' ? 'معطّل' : 'Disabled')}
                            </p>
                        </div>
                        <button
                            onClick={handleDarkModeToggle}
                            className={`relative w-16 h-8 rounded-full transition-colors ${settings.darkMode ? 'bg-yellow-500' : 'bg-gray-300 dark:bg-gray-600'
                                }`}
                        >
                            <div
                                className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-transform ${settings.darkMode ? 'translate-x-8 rtl:-translate-x-8' : 'translate-x-1 rtl:-translate-x-1'
                                    }`}
                            />
                        </button>
                    </div>
                </motion.div>

                {/* Language */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="card-luxury dark:bg-dark-800"
                >
                    <h2 className="text-xl font-bold mb-4 text-dark-900 dark:text-white flex items-center">
                        <span className="text-2xl ml-3 rtl:ml-0 rtl:mr-3">🌐</span>
                        {i18n.language === 'ar' ? 'اللغة' : 'Language'}
                    </h2>
                    <div className="flex gap-3">
                        <button
                            onClick={() => i18n.changeLanguage('ar')}
                            className={`flex-1 px-6 py-4 rounded-lg font-semibold transition-all ${i18n.language === 'ar'
                                ? 'bg-yellow-500 text-white shadow-lg'
                                : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-600'
                                }`}
                        >
                            العربية
                        </button>
                        <button
                            onClick={() => i18n.changeLanguage('en')}
                            className={`flex-1 px-6 py-4 rounded-lg font-semibold transition-all ${i18n.language === 'en'
                                ? 'bg-yellow-500 text-white shadow-lg'
                                : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-600'
                                }`}
                        >
                            English
                        </button>
                    </div>
                </motion.div>

                {/* Notifications */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="card-luxury dark:bg-dark-800"
                >
                    <div className="flex justify-between items-center">
                        <div>
                            <h2 className="text-xl font-bold text-dark-900 dark:text-white flex items-center">
                                <span className="text-2xl ml-3 rtl:ml-0 rtl:mr-3">
                                    {settings.notificationsMuted ? '🔕' : '🔔'}
                                </span>
                                {i18n.language === 'ar' ? 'صوت الإشعارات' : 'Notification Sound'}
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400 mt-1">
                                {settings.notificationsMuted ? (i18n.language === 'ar' ? 'مكتوم' : 'Muted') : (i18n.language === 'ar' ? 'مفعّل' : 'Enabled')}
                            </p>
                        </div>
                        <button
                            onClick={handleNotificationToggle}
                            className={`relative w-16 h-8 rounded-full transition-colors ${!settings.notificationsMuted ? 'bg-yellow-500' : 'bg-gray-300 dark:bg-gray-600'
                                }`}
                        >
                            <div
                                className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-transform ${!settings.notificationsMuted ? 'translate-x-8 rtl:-translate-x-8' : 'translate-x-1 rtl:-translate-x-1'
                                    }`}
                            />
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Settings;
