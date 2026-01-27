import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MediaUploader = ({ 
    media = [], 
    onChange, 
    type = 'images', // 'images' or 'videos'
    maxFiles = 10,
    label 
}) => {
    const [dragActive, setDragActive] = useState(false);
    const [previews, setPreviews] = useState(media);
    const fileInputRef = useRef(null);

    // Sync previews with media prop changes
    useEffect(() => {
        setPreviews(media);
    }, [media]);

    const acceptTypes = type === 'images' 
        ? 'image/jpeg,image/png,image/webp,image/jpg'
        : 'video/mp4,video/webm,video/ogg';

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFiles(Array.from(e.dataTransfer.files));
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files.length > 0) {
            handleFiles(Array.from(e.target.files));
        }
    };

    const handleFiles = (files) => {
        const validFiles = [];
        const maxVideoSize = 1024 * 1024 * 1024; // 1GB in bytes
        const maxImageSize = 10 * 1024 * 1024; // 10MB in bytes
        
        for (const file of files) {
            // Check file type
            if (type === 'images' && !file.type.startsWith('image/')) {
                alert(`الملف "${file.name}" ليس صورة صالحة`);
                continue;
            }
            if (type === 'videos' && !file.type.startsWith('video/')) {
                alert(`الملف "${file.name}" ليس فيديو صالح`);
                continue;
            }

            // Check file size
            if (type === 'videos' && file.size > maxVideoSize) {
                alert(`الفيديو "${file.name}" كبير جداً. الحجم الأقصى: 1GB\nحجم الملف: ${formatSize(file.size)}`);
                continue;
            }
            if (type === 'images' && file.size > maxImageSize) {
                alert(`الصورة "${file.name}" كبيرة جداً. الحجم الأقصى: 10MB\nحجم الملف: ${formatSize(file.size)}`);
                continue;
            }

            validFiles.push(file);
        }

        if (validFiles.length === 0) {
            return;
        }

        if (previews.length + validFiles.length > maxFiles) {
            alert(`يمكنك رفع ${maxFiles} ملفات كحد أقصى`);
            return;
        }

        // Create previews
        const newPreviews = validFiles.map(file => ({
            file,
            url: URL.createObjectURL(file),
            name: file.name,
            size: file.size,
            type: file.type,
            isNew: true
        }));

        const updated = [...previews, ...newPreviews];
        setPreviews(updated);
        onChange(updated);
    };

    const handleRemove = (index) => {
        const updated = previews.filter((_, i) => i !== index);
        setPreviews(updated);
        onChange(updated);
    };

    const handleUrlAdd = () => {
        const url = prompt(type === 'images' ? 'أدخل رابط الصورة:' : 'أدخل رابط الفيديو (YouTube, Vimeo, أو رابط مباشر):');
        if (url && url.trim()) {
            const newItem = {
                url: url.trim(),
                name: url.split('/').pop(),
                isUrl: true,
                type: type === 'images' ? 'image/url' : 'video/url'
            };
            const updated = [...previews, newItem];
            setPreviews(updated);
            onChange(updated);
        }
    };

    const formatSize = (bytes) => {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    };

    const getVideoEmbedUrl = (url) => {
        // YouTube
        if (url.includes('youtube.com') || url.includes('youtu.be')) {
            const videoId = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/)?.[1];
            return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
        }
        // Vimeo
        if (url.includes('vimeo.com')) {
            const videoId = url.match(/vimeo\.com\/(\d+)/)?.[1];
            return videoId ? `https://player.vimeo.com/video/${videoId}` : url;
        }
        return url;
    };

    return (
        <div className="space-y-4">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                {label || (type === 'images' ? 'الصور' : 'الفيديوهات')}
            </label>

            {/* Upload Area */}
            <div
                className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all ${
                    dragActive 
                        ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' 
                        : 'border-gray-300 dark:border-gray-600 hover:border-yellow-400'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept={acceptTypes}
                    onChange={handleChange}
                    className="hidden"
                />

                <div className="space-y-4">
                    <div className="text-6xl">
                        {type === 'images' ? '🖼️' : '🎬'}
                    </div>
                    <div>
                        <p className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
                            اسحب الملفات هنا أو
                        </p>
                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="px-6 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors"
                        >
                            اختر ملفات
                        </button>
                        <button
                            type="button"
                            onClick={handleUrlAdd}
                            className="mr-3 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                        >
                            أضف رابط
                        </button>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        {type === 'images' 
                            ? 'PNG, JPG, WEBP حتى 10MB لكل صورة'
                            : 'MP4, WEBM, OGG حتى 1GB لكل فيديو، أو روابط YouTube/Vimeo'}
                    </p>
                    <p className="text-xs text-gray-400">
                        الحد الأقصى: {maxFiles} ملف
                    </p>
                </div>
            </div>

            {/* Preview Grid */}
            <AnimatePresence>
                {previews.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6"
                    >
                        {previews.map((item, index) => (
                            <motion.div
                                key={index}
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                className="relative group bg-gray-100 dark:bg-dark-800 rounded-lg overflow-hidden border-2 border-gray-200 dark:border-gray-700"
                            >
                                {/* Preview */}
                                <div className="aspect-video w-full bg-gray-200 dark:bg-dark-900">
                                    {type === 'images' ? (
                                        <img
                                            src={item.url}
                                            alt={item.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : item.isUrl ? (
                                        <div className="w-full h-full flex items-center justify-center bg-gray-800 text-white p-2">
                                            <div className="text-center">
                                                <div className="text-3xl mb-2">🎬</div>
                                                <div className="text-xs break-all px-2">
                                                    {item.url.substring(0, 40)}...
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <video
                                            src={item.url}
                                            className="w-full h-full object-cover"
                                            controls={false}
                                        />
                                    )}
                                </div>

                                {/* Info */}
                                <div className="p-2 bg-white dark:bg-dark-800">
                                    <p className="text-xs font-medium text-gray-700 dark:text-gray-300 truncate">
                                        {item.name}
                                    </p>
                                    {item.size && (
                                        <p className="text-xs text-gray-500">
                                            {formatSize(item.size)}
                                        </p>
                                    )}
                                    {item.isUrl && (
                                        <span className="text-xs text-blue-500">رابط خارجي</span>
                                    )}
                                </div>

                                {/* Remove Button */}
                                <button
                                    type="button"
                                    onClick={() => handleRemove(index)}
                                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {previews.length > 0 && (
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    {previews.length} / {maxFiles} ملفات
                </p>
            )}
        </div>
    );
};

export default MediaUploader;
