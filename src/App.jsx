import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './i18n/config';
import './index.css';
import { trackVisit } from './api/visits';

// Layout Components
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/shared/ScrollToTop';
import Breadcrumb from './components/shared/Breadcrumb';

// Pages
import HomePage from './pages/HomePage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import AboutUsPage from './pages/AboutUsPage';
import OurServicesPage from './pages/OurServicesPage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ServiceDetailPage from './pages/ServiceDetailPage';

// Feature Pages
import SpecializedSolutions from './pages/features/SpecializedSolutions';
import LocalCoverage from './pages/features/LocalCoverage';
import CustomerSupport from './pages/features/CustomerSupport';

// Admin Pages
import AdminSignIn from './pages/admin/AdminSignIn';
import AdminDashboard from './pages/admin/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
    const location = useLocation();
    const { i18n } = useTranslation();
    const [darkMode, setDarkMode] = useState(localStorage.getItem('darkMode') === 'true');
    const [direction, setDirection] = useState('rtl');

    // Track visitor on first load
    useEffect(() => {
        const sessionId = localStorage.getItem('sessionId') || `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        if (!localStorage.getItem('sessionId')) {
            localStorage.setItem('sessionId', sessionId);
            trackVisit(sessionId, window.location.href, document.referrer);
        }
    }, []);

    useEffect(() => {
        // Set direction based on language
        const dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
        setDirection(dir);

        // Force immediate application of direction
        const html = document.documentElement;
        html.setAttribute('dir', dir);
        html.setAttribute('lang', i18n.language);
        html.style.direction = dir;

        // Ensure body also has correct direction
        document.body.style.direction = dir;

        // Force a reflow to ensure styles are applied
        void html.offsetHeight;
    }, [i18n.language]);

    // Check if current route is admin signin (don't show header/footer)
    const isAdminSignIn = location.pathname === '/admin-signin';
    const isAdminRoute = location.pathname.startsWith('/admin') && location.pathname !== '/admin-signin';

    return (
        <div className="App">
            <ScrollToTop />

            {!isAdminSignIn && !isAdminRoute && <Header />}

            <main>
                {!isAdminSignIn && !isAdminRoute && location.pathname !== '/' && <Breadcrumb />}

                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                    <Route path="/terms-of-service" element={<TermsOfService />} />
                    <Route path="/about" element={<AboutUsPage />} />
                    <Route path="/services" element={<OurServicesPage />} />
                    <Route path="/services/:serviceId" element={<ServiceDetailPage />} />
                    <Route path="/products" element={<ProductsPage />} />
                    <Route path="/products/:productId" element={<ProductDetailPage />} />

                    {/* Feature Pages */}
                    <Route path="/features/specialized-solutions" element={<SpecializedSolutions />} />
                    <Route path="/features/local-coverage" element={<LocalCoverage />} />
                    <Route path="/features/customer-support" element={<CustomerSupport />} />

                    {/* Admin Routes */}
                    <Route path="/admin-signin" element={<AdminSignIn />} />
                    <Route
                        path="/admin/*"
                        element={
                            <ProtectedRoute>
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </main>

            {!isAdminSignIn && !isAdminRoute && <Footer />}
        </div>
    );
}

export default App;

