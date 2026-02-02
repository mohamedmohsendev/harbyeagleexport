import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    const { t, i18n } = useTranslation();
    const location = useLocation();
    const navigate = useNavigate();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const isRTL = i18n.language === 'ar';
    const isHomePage = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        // Load dark mode preference from localStorage
        const savedMode = localStorage.getItem('darkMode');
        if (savedMode === 'true') {
            setIsDarkMode(true);
            document.documentElement.classList.add('dark');
        }
    }, []);

    const toggleLanguage = () => {
        const newLang = i18n.language === 'ar' ? 'en' : 'ar';
        i18n.changeLanguage(newLang);
        localStorage.setItem('language', newLang);
    };

    const toggleDarkMode = () => {
        const newMode = !isDarkMode;
        setIsDarkMode(newMode);
        localStorage.setItem('darkMode', newMode.toString());

        if (newMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    };

    const navLinks = [
        { key: 'home', href: '/', section: '#home' },
        { key: 'about', href: '/about', section: '#about' },
        { key: 'products', href: '/products', section: '#products' },
        { key: 'services', href: '/services', section: '#services' },
        { key: 'contact', href: '/', section: '#contact' },
    ];

    const handleNavClick = (e, link) => {
        e.preventDefault();

        // For home page sections, use smooth scroll
        if (isHomePage && link.section) {
            setIsMobileMenuOpen(false);
            setTimeout(() => {
                const element = document.querySelector(link.section);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 300); // Wait for menu close animation
            return;
        }

        // For contact link from other pages, navigate to home then scroll
        if (!isHomePage && link.key === 'contact') {
            setIsMobileMenuOpen(false);
            setTimeout(() => {
                navigate('/');
                setTimeout(() => {
                    const element = document.querySelector(link.section);
                    if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                    }
                }, 100);
            }, 300);
            return;
        }

        // For other links, navigate to the page
        setIsMobileMenuOpen(false);
        setTimeout(() => {
            navigate(link.href);
        }, 300);
    };

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? 'bg-white/95 dark:bg-dark-900/95 backdrop-blur-md shadow-lg'
                : 'bg-dark-900/80 dark:bg-dark-900/80 backdrop-blur-sm'
                }`}
        >
            <div className="container-custom">
                <div className="flex items-center justify-between h-20">
                    {/* Logo - Luxury Golden Eagle */}
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center"
                    >
                        <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                            <motion.img
                                src="/images/harby_eagle_logo.png"
                                alt="Harpy Eagle - Luxury Shipping"
                                className="h-16 w-16 rounded-full object-cover shadow-2xl ring-2 ring-yellow-500/70 hover:ring-4 transition-all"
                                whileHover={{ rotate: 360, scale: 1.1 }}
                                transition={{ duration: 0.6 }}
                            />
                            <span className={`text-2xl font-bold ${isScrolled ? 'text-dark-900 dark:text-white' : 'text-white'} hidden md:block`} style={{ fontFamily: 'Oswald, sans-serif' }}>
                                {t('hero.title')}
                            </span>
                        </Link>
                    </motion.div>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-8 rtl:space-x-reverse">
                        {navLinks.map((link) => (
                            <motion.a
                                key={link.key}
                                href={link.href}
                                onClick={(e) => handleNavClick(e, link)}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className={`font-semibold transition-colors ${isScrolled
                                    ? 'text-dark-900 dark:text-white hover:text-yellow-600 dark:hover:text-yellow-400'
                                    : 'text-white hover:text-yellow-400'
                                    }`}
                            >
                                {t(`nav.${link.key}`)}
                            </motion.a>
                        ))}
                    </nav>

                    {/* Contact Info, Dark Mode & Language Switcher */}
                    <div className="hidden lg:flex items-center space-x-6 rtl:space-x-reverse">
                        <motion.a
                            href="tel:01205580247"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                            className={`group relative flex items-center space-x-4 rtl:space-x-reverse px-5 py-3 rounded-2xl transition-all duration-300 ${isScrolled
                                ? 'bg-gradient-to-r from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 shadow-md hover:shadow-xl'
                                : 'bg-white/10 backdrop-blur-md hover:bg-white/20 shadow-lg hover:shadow-2xl'
                                }`}
                        >
                            {/* Animated Phone Icon */}
                            <motion.div
                                whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                                transition={{ duration: 0.5 }}
                                className="relative"
                            >
                                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-yellow-500/50 transition-all">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                                {/* Pulse Effect */}
                                <span className="absolute inset-0 rounded-full bg-yellow-400 animate-ping opacity-20"></span>
                            </motion.div>

                            {/* Phone Number */}
                            <div className="text-right rtl:text-left">
                                <p className={`text-xs font-medium mb-0.5 ${isScrolled ? 'text-gray-600 dark:text-gray-400' : 'text-white/80'
                                    }`}>
                                    {t('contact.callLabel')}
                                </p>
                                <p className={`text-lg font-bold tracking-wide ${isScrolled
                                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-yellow-700 dark:from-yellow-400 dark:to-yellow-500'
                                    : 'text-white'
                                    } group-hover:scale-105 transition-transform inline-block`}
                                    style={{ fontFamily: 'Oswald, sans-serif', direction: 'ltr' }}
                                >
                                    {t('contact.callNumber')}
                                </p>
                            </div>
                        </motion.a>

                        {/* Dark Mode Toggle */}
                        <motion.button
                            whileHover={{ scale: 1.1, rotate: 180 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={toggleDarkMode}
                            className={`p-2 rounded-lg transition-all ${isScrolled
                                ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'
                                : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
                                }`}
                            title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
                        >
                            <AnimatePresence mode="wait">
                                {isDarkMode ? (
                                    <motion.svg
                                        key="sun"
                                        initial={{ rotate: -180, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: 180, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="w-5 h-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                    </motion.svg>
                                ) : (
                                    <motion.svg
                                        key="moon"
                                        initial={{ rotate: 180, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: -180, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="w-5 h-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                    </motion.svg>
                                )}
                            </AnimatePresence>
                        </motion.button>

                        {/* Language Switcher */}
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={toggleLanguage}
                            className={`px-4 py-2 rounded-lg font-semibold transition-all ${isScrolled
                                ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white hover:from-yellow-600 hover:to-yellow-700 shadow-lg'
                                : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
                                }`}
                        >
                            {i18n.language === 'ar' ? 'EN' : 'عربي'}
                        </motion.button>
                    </div>

                    {/* Mobile Menu Button */}
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className={`lg:hidden p-2 rounded-lg ${isScrolled ? 'text-dark-900 dark:text-white' : 'text-white'}`}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </motion.button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white dark:bg-dark-900 border-t dark:border-gray-800"
                    >
                        <div className="container-custom py-4">
                            <nav className="flex flex-col space-y-4">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.key}
                                        href={link.href}
                                        onClick={(e) => handleNavClick(e, link)}
                                        className="text-dark-900 dark:text-white hover:text-yellow-600 dark:hover:text-yellow-400 font-semibold transition-colors"
                                    >
                                        {t(`nav.${link.key}`)}
                                    </a>
                                ))}

                                {/* Mobile Dark Mode Toggle */}
                                <button
                                    onClick={toggleDarkMode}
                                    className="flex items-center justify-between bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 px-4 py-2 rounded-lg font-semibold transition-colors text-left rtl:text-right"
                                >
                                    <span>{isDarkMode ? 'الوضع النهاري' : 'الوضع الليلي'}</span>
                                    {isDarkMode ? (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                        </svg>
                                    ) : (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                        </svg>
                                    )}
                                </button>

                                <button
                                    onClick={toggleLanguage}
                                    className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-colors text-left rtl:text-right"
                                >
                                    {i18n.language === 'ar' ? 'English' : 'العربية'}
                                </button>
                            </nav>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
};

export default Header;
