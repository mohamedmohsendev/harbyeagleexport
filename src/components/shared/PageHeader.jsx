import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const PageHeader = ({ title, subtitle, description, backgroundImage }) => {
    const { i18n } = useTranslation();

    return (
        <div className="relative bg-gradient-to-br from-dark-900 via-dark-800 to-yellow-900 dark:from-black dark:via-dark-900 dark:to-yellow-950 text-white py-20 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 luxury-pattern opacity-10" />

            {/* Background Image Overlay */}
            {backgroundImage && (
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-20"
                    style={{ backgroundImage: `url(${backgroundImage})` }}
                />
            )}

            {/* Animated Gradient Orbs */}
            <motion.div
                className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/20 rounded-full blur-3xl"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />
            <motion.div
                className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
                animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.5, 0.3, 0.5],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />

            <div className="container-custom relative z-10">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-4xl mx-auto"
                >
                    {subtitle && (
                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-yellow-400 font-semibold mb-4 uppercase tracking-wider text-sm md:text-base"
                        >
                            {subtitle}
                        </motion.p>
                    )}

                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gradient-gold"
                    >
                        {title}
                    </motion.h1>

                    {description && (
                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-gray-300 text-lg md:text-xl leading-relaxed"
                        >
                            {description}
                        </motion.p>
                    )}
                </motion.div>
            </div>

            {/* Bottom Wave */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                    <path
                        d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
                        fill="currentColor"
                        className="text-white dark:text-dark-900"
                    />
                </svg>
            </div>
        </div>
    );
};

export default PageHeader;
