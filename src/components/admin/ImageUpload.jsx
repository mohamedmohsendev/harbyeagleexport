import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ImageUpload = ({ value, onChange, label = "رابط الصورة" }) => {
    const [isDragging, setIsDragging] = useState(false);
    const [preview, setPreview] = useState(value || '');
    const blobUrlRef = useRef(null);

    // Cleanup blob URL when component unmounts or preview changes
    useEffect(() => {
        return () => {
            if (blobUrlRef.current && blobUrlRef.current.startsWith('blob:')) {
                URL.revokeObjectURL(blobUrlRef.current);
            }
        };
    }, []);

    // Update preview when value prop changes
    useEffect(() => {
        if (value !== preview) {
            setPreview(value || '');
        }
    }, [value]);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);

        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            handleFile(file);
        }
    };

    const handleFileInput = (e) => {
        const file = e.target.files[0];
        if (file) {
            handleFile(file);
        }
    };

    const handleFile = (file) => {
        // Revoke previous blob URL if exists
        if (blobUrlRef.current && blobUrlRef.current.startsWith('blob:')) {
            URL.revokeObjectURL(blobUrlRef.current);
        }

        // Create object URL for preview
        const objectUrl = URL.createObjectURL(file);
        blobUrlRef.current = objectUrl;
        setPreview(objectUrl);

        // For now, we'll just use the object URL
        // In production, you'd upload to a server/cloud storage
        onChange(objectUrl);
    };

    return (
        <div className="space-y-3">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                {label}
            </label>

            {/* Drag & Drop Area */}
            <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-lg p-6 transition-all ${isDragging
                    ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/10'
                    : 'border-gray-300 dark:border-gray-600 hover:border-yellow-400'
                    }`}
            >
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileInput}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />

                <div className="text-center">
                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                        اسحب الصورة هنا أو اضغط للاختيار
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        PNG, JPG, GIF up to 10MB
                    </p>
                </div>
            </div>

            {/* Preview */}
            {preview && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative"
                >
                    <img
                        src={preview}
                        alt="Preview"
                        className="w-full h-48 object-cover rounded-lg"
                    />
                    <button
                        type="button"
                        onClick={() => {
                            // Revoke blob URL if exists
                            if (blobUrlRef.current && blobUrlRef.current.startsWith('blob:')) {
                                URL.revokeObjectURL(blobUrlRef.current);
                                blobUrlRef.current = null;
                            }
                            setPreview('');
                            onChange('');
                        }}
                        className="absolute top-2 right-2 p-2 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </motion.div>
            )}
        </div>
    );
};

export default ImageUpload;
