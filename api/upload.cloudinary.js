/**
 * PRODUCTION-READY UPLOAD HANDLER WITH CLOUDINARY
 * 
 * This is a drop-in replacement for api/upload.js that uses Cloudinary
 * instead of local filesystem storage. Perfect for serverless deployments.
 * 
 * Setup:
 * 1. npm install cloudinary
 * 2. Add to .env:
 *    CLOUDINARY_CLOUD_NAME=your_cloud_name
 *    CLOUDINARY_API_KEY=your_api_key
 *    CLOUDINARY_API_SECRET=your_api_secret
 * 3. Replace api/upload.js with this file
 */

import formidable from 'formidable';
import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

export default async (req, res) => {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ success: false, error: 'Method not allowed' });
    }

    try {
        const form = formidable({
            maxFileSize: 1024 * 1024 * 1024, // 1GB
            keepExtensions: true
        });

        form.parse(req, async (err, fields, files) => {
            if (err) {
                console.error('Upload error:', err);
                return res.status(500).json({ success: false, error: err.message });
            }

            const file = files.file;
            if (!file) {
                return res.status(400).json({ success: false, error: 'No file uploaded' });
            }

            const uploadedFile = Array.isArray(file) ? file[0] : file;

            try {
                // Upload to Cloudinary
                const result = await cloudinary.uploader.upload(uploadedFile.filepath, {
                    folder: 'transportio/uploads',
                    resource_type: 'auto', // Supports images, videos, etc.
                    transformation: [
                        { quality: 'auto:good' }, // Automatic quality optimization
                        { fetch_format: 'auto' }  // Automatic format optimization
                    ]
                });

                // Delete temporary file
                fs.unlinkSync(uploadedFile.filepath);

                console.log('✅ File uploaded to Cloudinary:', result.secure_url);

                return res.json({
                    success: true,
                    url: result.secure_url,
                    publicId: result.public_id,
                    format: result.format,
                    width: result.width,
                    height: result.height,
                    size: result.bytes
                });

            } catch (uploadError) {
                console.error('Cloudinary upload error:', uploadError);
                return res.status(500).json({
                    success: false,
                    error: 'Failed to upload to cloud storage'
                });
            }
        });

    } catch (error) {
        console.error('Upload error:', error);
        return res.status(500).json({ success: false, error: error.message });
    }
};
