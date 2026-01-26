import { useState } from 'react';
import { motion } from 'framer-motion';

const ImageUploader = ({
    value = '',
    onChange,
    label = 'Upload Image',
    multiple = false,
    maxFiles = 5
}) => {
    const [preview, setPreview] = useState(value);
    const [previews, setPreviews] = useState(Array.isArray(value) ? value : []);
    const [uploading, setUploading] = useState(false);

    const handleFileChange = async (e) => {
        const files = Array.from(e.target.files);

        if (files.length === 0) return;

        setUploading(true);

        try {
            if (multiple) {
                // Handle multiple files
                const newPreviews = [];
                for (const file of files.slice(0, maxFiles)) {
                    const reader = new FileReader();
                    const dataUrl = await new Promise((resolve) => {
                        reader.onload = (e) => resolve(e.target.result);
                        reader.readAsDataURL(file);
                    });
                    newPreviews.push(dataUrl);
                }
                setPreviews([...previews, ...newPreviews].slice(0, maxFiles));
                onChange([...previews, ...newPreviews].slice(0, maxFiles));
            } else {
                // Handle single file
                const file = files[0];
                const reader = new FileReader();
                reader.onload = (e) => {
                    setPreview(e.target.result);
                    onChange(e.target.result);
                };
                reader.readAsDataURL(file);
            }
        } catch (error) {
            console.error('Error uploading image:', error);
        } finally {
            setUploading(false);
        }
    };

    const removeImage = (index) => {
        if (multiple) {
            const newPreviews = previews.filter((_, i) => i !== index);
            setPreviews(newPreviews);
            onChange(newPreviews);
        } else {
            setPreview('');
            onChange('');
        }
    };

    return (
        <div>
            <label className="block text-sm font-semibold text-dark-900 dark:text-white mb-2">
                {label}
            </label>

            <div className="space-y-4">
                {/* Upload Button */}
                <div className="relative">
                    <input
                        type="file"
                        accept="image/*"
                        multiple={multiple}
                        onChange={handleFileChange}
                        className="hidden"
                        id="image-upload"
                        disabled={uploading || (multiple && previews.length >= maxFiles)}
                    />
                    <label
                        htmlFor="image-upload"
                        className={`flex items-center justify-center w-full px-4 py-3 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-yellow-500 dark:hover:border-yellow-400 transition-colors ${uploading || (multiple && previews.length >= maxFiles) ? 'opacity-50 cursor-not-allowed' : ''
                            }`}
                    >
                        <div className="text-center">
                            <svg className="w-8 h-8 mx-auto mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                            </svg>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                {uploading ? 'Uploading...' : 'Click to upload or drag and drop'}
                            </p>
                            {multiple && (
                                <p className="text-xs text-gray-500 mt-1">
                                    {previews.length}/{maxFiles} images
                                </p>
                            )}
                        </div>
                    </label>
                </div>

                {/* Preview */}
                {!multiple && preview && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative rounded-lg overflow-hidden border-2 border-gray-200 dark:border-gray-700"
                    >
                        <img
                            src={preview}
                            alt="Preview"
                            className="w-full h-48 object-cover"
                        />
                        <button
                            onClick={() => removeImage()}
                            className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </motion.div>
                )}

                {/* Multiple Previews */}
                {multiple && previews.length > 0 && (
                    <div className="grid grid-cols-3 gap-3">
                        {previews.map((img, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="relative rounded-lg overflow-hidden border-2 border-gray-200 dark:border-gray-700"
                            >
                                <img
                                    src={img}
                                    alt={`Preview ${index + 1}`}
                                    className="w-full h-24 object-cover"
                                />
                                <button
                                    onClick={() => removeImage(index)}
                                    className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                                >
                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ImageUploader;
