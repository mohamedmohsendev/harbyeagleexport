import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const Hero = () => {
    const { t, i18n } = useTranslation();
    const isRTL = i18n.language === 'ar';

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center overflow-hidden"
            style={{
                backgroundImage: 'url(/images/hero_background_1769140080883.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
            }}
        >
            {/* Luxury Dark Overlay with Gold Gradient */}
            <div className={`absolute inset-0 ${isRTL ? 'bg-gradient-to-l' : 'bg-gradient-to-r'} from-dark-900/95 via-dark-900/80 to-dark-900/70`} />

            {/* Gold Shimmer Effect */}
            <div className="absolute inset-0 shimmer opacity-20" />

            {/* Animated Gold Particles */}
            <div className="absolute inset-0 overflow-hidden">
                {[...Array(30)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-yellow-400/40 rounded-full"
                        initial={{
                            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920),
                            y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080),
                            opacity: 0
                        }}
                        animate={{
                            y: [null, Math.random() * -100 - 50],
                            opacity: [0, 1, 0]
                        }}
                        transition={{
                            duration: Math.random() * 3 + 2,
                            repeat: Infinity,
                            delay: Math.random() * 2
                        }}
                    />
                ))}
            </div>

            {/* Luxury Golden Eagle Logo Watermark */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.05, scale: 1 }}
                transition={{ duration: 2 }}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]"
            >
                <img
                    src="/images/harby_eagle_logo.png"
                    alt=""
                    className="w-full h-full object-contain opacity-30"
                />
            </motion.div>

            {/* Decorative Gold Pattern - Top */}
            <motion.div
                initial={{ opacity: 0, x: isRTL ? 100 : -100 }}
                animate={{ opacity: 0.5, x: 0 }}
                transition={{ duration: 1 }}
                className={`absolute top-12 ${isRTL ? 'right-0' : 'left-0'} w-48 h-48 diagonal-stripes-gold`}
            />

            {/* Decorative Gold Pattern - Bottom */}
            <motion.div
                initial={{ opacity: 0, x: isRTL ? -100 : 100 }}
                animate={{ opacity: 0.5, x: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className={`absolute bottom-12 ${isRTL ? 'left-0' : 'right-0'} w-48 h-48 diagonal-stripes-gold`}
            />

            {/* Glowing Gold Orbs */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.4, 0.2]
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute top-1/4 right-1/4 w-96 h-96 bg-yellow-500/20 rounded-full blur-3xl"
            />
            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.15, 0.3, 0.15]
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                }}
                className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl"
            />

            {/* Content */}
            <div className="container-custom relative z-10 py-32 overflow-visible">
                <div className="max-w-4xl overflow-visible">
                    {/* Luxury Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-6"
                    >
                        <span className="inline-block glass-gold px-8 py-3 rounded-full text-yellow-400 font-bold uppercase tracking-wider text-sm">
                            ✦ {t('hero.title')} ✦
                        </span>
                    </motion.div>

                    {/* Animated Title */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="overflow-visible"
                    >
                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-8 leading-none py-4 overflow-visible">
                            <motion.span
                                initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="block text-gradient-gold uppercase tracking-tight mb-6 md:mb-8 px-2 overflow-visible"
                                style={{
                                    fontFamily: isRTL ? 'Cairo, sans-serif' : 'Oswald, sans-serif',
                                    fontWeight: isRTL ? 900 : 700,
                                    textShadow: '0 0 60px rgba(234, 179, 8, 0.6), 0 4px 20px rgba(0, 0, 0, 0.8)',
                                    lineHeight: '1.2',
                                    display: 'block',
                                    paddingTop: '0.5rem',
                                    paddingBottom: '0.5rem'
                                }}
                            >
                                {isRTL ? 'إلى كل' : 'TO EVERY'}
                            </motion.span>
                            <motion.span
                                initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 0.6 }}
                                className="block text-white uppercase tracking-tight"
                                style={{
                                    fontFamily: isRTL ? 'Cairo, sans-serif' : 'Oswald, sans-serif',
                                    fontWeight: isRTL ? 900 : 700,
                                    textShadow: '0 4px 20px rgba(0, 0, 0, 0.8)',
                                    lineHeight: '1'
                                }}
                            >
                                {isRTL ? 'اتجاه' : 'DIRECTION'}
                            </motion.span>
                        </h1>
                    </motion.div>

                    {/* Animated Gold Line */}
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '250px' }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="h-1 bg-gradient-to-r from-yellow-600 via-yellow-400 to-transparent mb-8 gold-glow"
                    />

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1 }}
                        className="text-white/95 text-xl md:text-2xl mb-10 max-w-2xl leading-relaxed font-medium"
                    >
                        {t('hero.description')}
                    </motion.p>

                    {/* Luxury CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.2 }}
                        className="flex flex-wrap gap-4"
                    >
                        <motion.a
                            href="#services"
                            whileHover={{ scale: 1.05, x: isRTL ? -10 : 10 }}
                            whileTap={{ scale: 0.95 }}
                            className="group relative inline-block border-2 border-yellow-500 text-yellow-400 px-10 py-4 font-bold text-lg uppercase tracking-wider overflow-hidden gold-glow"
                            style={{ fontFamily: 'Oswald, sans-serif' }}
                        >
                            <span className="relative z-10 group-hover:text-dark-900 transition-colors duration-300">
                                {t('hero.cta')}
                            </span>
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-yellow-600 to-yellow-400"
                                initial={{ x: isRTL ? '100%' : '-100%' }}
                                whileHover={{ x: 0 }}
                                transition={{ duration: 0.3 }}
                            />
                        </motion.a>

                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-block bg-gradient-to-r from-yellow-600 via-yellow-500 to-secondary-500 text-dark-900 px-10 py-4 font-bold text-lg uppercase tracking-wider gold-shadow hover:gold-glow transition-all duration-300"
                            style={{ fontFamily: 'Oswald, sans-serif' }}
                        >
                            {t('common.contactUs')}
                        </motion.a>
                    </motion.div>

                    {/* Luxury Stats Counter */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.4 }}
                        className="grid grid-cols-3 gap-8 mt-16 max-w-2xl"
                    >
                        {[
                            { number: '10+', label: isRTL ? 'سنوات خبرة' : 'Years Experience' },
                            { number: '500+', label: isRTL ? 'عميل سعيد' : 'Happy Clients' },
                            { number: '100%', label: isRTL ? 'تغطية شاملة' : 'Nationwide Coverage' }
                        ].map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ duration: 0.5, delay: 1.6 + index * 0.1 }}
                                whileHover={{ scale: 1.1, y: -5 }}
                                className="text-center glass-gold p-6 rounded-xl"
                            >
                                <div className="text-4xl md:text-5xl font-bold text-gradient-gold mb-2" style={{ fontFamily: 'Oswald, sans-serif' }}>
                                    {stat.number}
                                </div>
                                <div className="text-yellow-200 text-sm uppercase tracking-wider font-semibold">
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Luxury Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="flex flex-col items-center text-yellow-400 hover:text-yellow-300 transition-colors cursor-pointer"
                    onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
                >
                    <span className="text-sm mb-2 font-medium uppercase tracking-wider">Scroll</span>
                    <motion.svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        animate={{ y: [0, 5, 0] }}
                        transition={{ duration: 1, repeat: Infinity }}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </motion.svg>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
