import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const Breadcrumb = () => {
    const location = useLocation();
    const { t, i18n } = useTranslation();

    const pathnames = location.pathname.split('/').filter(x => x);

    // Don't show breadcrumb on home page
    if (pathnames.length === 0) return null;

    const getBreadcrumbName = (path) => {
        const breadcrumbMap = {
            'privacy-policy': i18n.language === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy',
            'terms-of-service': i18n.language === 'ar' ? 'اتفاقية المستخدم' : 'Terms of Service',
            'about': i18n.language === 'ar' ? 'من نحن' : 'About Us',
            'services': i18n.language === 'ar' ? 'خدماتنا' : 'Our Services',
            'products': i18n.language === 'ar' ? 'منتجاتنا' : 'Products',
            'contact': i18n.language === 'ar' ? 'اتصل بنا' : 'Contact',
            'admin': i18n.language === 'ar' ? 'لوحة التحكم' : 'Admin',
            'admin-signin': i18n.language === 'ar' ? 'تسجيل الدخول' : 'Sign In',
            'air-freight': i18n.language === 'ar' ? 'الشحن الجوي' : 'Air Freight',
            'road-freight': i18n.language === 'ar' ? 'الشحن البري' : 'Road Freight',
            'ocean-freight': i18n.language === 'ar' ? 'الشحن البحري' : 'Ocean Freight',
            'export': i18n.language === 'ar' ? 'تصدير المنتجات' : 'Export Services',
            'customs-clearance': i18n.language === 'ar' ? 'التخليص الجمركي' : 'Customs Clearance',
            'domestic-transport': i18n.language === 'ar' ? 'النقل الداخلي' : 'Domestic Transport',
        };

        return breadcrumbMap[path] || path;
    };

    return (
        <nav className="py-4 bg-gray-100 dark:bg-dark-800/50">
            <div className="container-custom">
                <ol className="flex items-center space-x-2 rtl:space-x-reverse text-sm">
                    <li>
                        <Link
                            to="/"
                            className="text-gray-600 dark:text-gray-400 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors flex items-center"
                        >
                            <svg className="w-4 h-4 ml-1 rtl:ml-0 rtl:mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                            </svg>
                            <span className="mr-1 rtl:mr-0 rtl:ml-1">{i18n.language === 'ar' ? 'الرئيسية' : 'Home'}</span>
                        </Link>
                    </li>
                    {pathnames.map((path, index) => {
                        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
                        const isLast = index === pathnames.length - 1;

                        return (
                            <li key={path} className="flex items-center">
                                <svg className="w-4 h-4 text-gray-400 mx-2" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                </svg>
                                {isLast ? (
                                    <span className="text-yellow-600 dark:text-yellow-400 font-semibold">
                                        {getBreadcrumbName(path)}
                                    </span>
                                ) : (
                                    <Link
                                        to={routeTo}
                                        className="text-gray-600 dark:text-gray-400 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors"
                                    >
                                        {getBreadcrumbName(path)}
                                    </Link>
                                )}
                            </li>
                        );
                    })}
                </ol>
            </div>
        </nav>
    );
};

export default Breadcrumb;
