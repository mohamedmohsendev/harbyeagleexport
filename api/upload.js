import formidable from 'formidable';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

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
        const uploadDir = path.join(process.cwd(), 'public', 'images');
        
        // Ensure upload directory exists
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        const form = formidable({
            uploadDir,
            keepExtensions: true,
            maxFileSize: 1024 * 1024 * 1024, // 1GB
            filename: (name, ext, part) => {
                const timestamp = Date.now();
                const originalName = part.originalFilename || 'file';
                const safeName = originalName.replace(/[^a-zA-Z0-9.-]/g, '_');
                return `uploaded_${timestamp}_${safeName}`;
            }
        });

        form.parse(req, (err, fields, files) => {
            if (err) {
                console.error('Upload error:', err);
                return res.status(500).json({ success: false, error: err.message });
            }

            const file = files.file;
            if (!file) {
                return res.status(400).json({ success: false, error: 'No file uploaded' });
            }

            // Get the uploaded file
            const uploadedFile = Array.isArray(file) ? file[0] : file;
            const filename = path.basename(uploadedFile.filepath);
            const url = `/images/${filename}`;

            console.log('✅ File uploaded successfully:', url);
            return res.json({ success: true, url });
        });
    } catch (error) {
        console.error('Upload error:', error);
        return res.status(500).json({ success: false, error: error.message });
    }
};
