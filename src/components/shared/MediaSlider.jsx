import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const MediaSlider = ({ images = [], videos = [], productName, isFeatured = false }) => {
    const { t } = useTranslation();
    const [currentIndex, setCurrentIndex] = useState(0);
    
    // Combine images and videos into one media array
    const allMedia = [
        ...images.map(url => ({ type: 'image', url })),
        ...videos.map(url => ({ type: 'video', url }))
    ];

    const totalItems = allMedia.length;

    if (totalItems === 0) {
        return null;
    }

    const currentItem = allMedia[currentIndex];

    const goToNext = () => {
        setCurrentIndex((prev) => (prev + 1) % totalItems);
    };

    const goToPrev = () => {
        setCurrentIndex((prev) => (prev - 1 + totalItems) % totalItems);
    };

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    const getVideoEmbedUrl = (url) => {
        // YouTube
        if (url.includes('youtube.com') || url.includes('youtu.be')) {
            const videoId = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/)?.[1];
            return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=0` : url;
        }
        // Vimeo
        if (url.includes('vimeo.com')) {
            const videoId = url.match(/vimeo\.com\/(\d+)/)?.[1];
            return videoId ? `https://player.vimeo.com/video/${videoId}` : url;
        }
        return url;
    };

    const isVideoUrl = (url) => {
        return url.includes('youtube.com') || url.includes('youtu.be') || url.includes('vimeo.com') || url.match(/\.(mp4|webm|ogg)$/i);
    };

    return (
        <div className="relative w-full">
            {/* Main Display Area */}
            <div className="relative aspect-video w-full bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/10 dark:to-yellow-800/10 rounded-2xl overflow-hidden">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 flex items-center justify-center p-4"
                    >
                        {currentItem.type === 'image' ? (
                            <img
                                src={currentItem.url}
                                alt={`${productName}`}
                                className="max-w-full max-h-full object-contain rounded-lg"
                                onError={(e) => {
                                    console.error('Image failed to load:', currentItem.url);
                                    e.target.style.display = 'none';
                                }}
                                loading="lazy"
                            />
                        ) : (
                            <div className="w-full h-full">
                                {isVideoUrl(currentItem.url) && (currentItem.url.includes('youtube') || currentItem.url.includes('vimeo')) ? (
                                    <iframe
                                        src={getVideoEmbedUrl(currentItem.url)}
                                        title={`${productName} Video ${currentIndex + 1}`}
                                        className="w-full h-full rounded-lg"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    />
                                ) : (
                                    <video
                                        src={currentItem.url}
                                        controls
                                        className="w-full h-full object-contain rounded-lg"
                                    >
                                        متصفحك لا يدعم عرض الفيديو
                                    </video>
                                )}
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>

                {/* Navigation Arrows */}
                {totalItems > 1 && (
                    <>
                        <button
                            onClick={goToPrev}
                            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 dark:bg-dark-900/90 hover:bg-white dark:hover:bg-dark-800 text-gray-800 dark:text-white rounded-full p-3 shadow-lg transition-all hover:scale-110 z-10"
                            aria-label="Previous"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <button
                            onClick={goToNext}
                            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 dark:bg-dark-900/90 hover:bg-white dark:hover:bg-dark-800 text-gray-800 dark:text-white rounded-full p-3 shadow-lg transition-all hover:scale-110 z-10"
                            aria-label="Next"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </>
                )}

                {/* Counter */}
                {totalItems > 1 && (
                    <div className="absolute top-4 right-4 bg-dark-900/80 text-white px-4 py-2 rounded-full text-sm font-semibold">
                        {currentIndex + 1} / {totalItems}
                    </div>
                )}

                {/* Featured Badge - Bottom Left */}
                {isFeatured && (
                    <div className="absolute bottom-4 left-4 rtl:left-auto rtl:right-4 bg-yellow-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2 z-10">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span>{t('products.featured')}</span>
                    </div>
                )}
            </div>

            {/* Thumbnail Navigation */}
            {totalItems > 1 && (
                <div className="mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-yellow-500 scrollbar-track-gray-200 dark:scrollbar-track-dark-800">
                    {allMedia.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                                index === currentIndex
                                    ? 'border-yellow-500 scale-105 shadow-lg'
                                    : 'border-gray-300 dark:border-gray-600 hover:border-yellow-400 opacity-70 hover:opacity-100'
                            }`}
                        >
                            {item.type === 'image' ? (
                                <img
                                    src={item.url}
                                    alt={`Thumbnail ${index + 1}`}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
                                    </svg>
                                </div>
                            )}
                            {item.type === 'video' && (
                                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
                                    </svg>
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            )}

            {/* Dots Indicator (for mobile) */}
            {totalItems > 1 && (
                <div className="mt-4 flex justify-center gap-2 md:hidden">
                    {allMedia.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`w-2 h-2 rounded-full transition-all ${
                                index === currentIndex
                                    ? 'bg-yellow-500 w-8'
                                    : 'bg-gray-300 dark:bg-gray-600 hover:bg-yellow-400'
                            }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default MediaSlider;
