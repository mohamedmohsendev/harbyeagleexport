# 🦅 Harby Eagle Export - Transportation & Logistics Platform

![GitHub repo size](https://img.shields.io/github/repo-size/mohamedmohsendev/harbyeagleexport)
![GitHub stars](https://img.shields.io/github/stars/mohamedmohsendev/harbyeagleexport?style=social)
![GitHub forks](https://img.shields.io/github/forks/mohamedmohsendev/harbyeagleexport?style=social)

## 📋 Overview

**Harby Eagle Export** is a comprehensive transportation and logistics web application built with modern technologies. The platform provides a complete solution for managing products, services, and customer interactions in the export and logistics industry.

### ✨ Key Features

- 🌐 **Multilingual Support** (Arabic & English)
- 📦 **Product Management System** with admin panel
- 🖼️ **Image Upload & Gallery** with local and cloud storage support
- 📊 **Analytics Dashboard** with visit tracking
- 💬 **Contact & Messaging System**
- 🎨 **Modern, Responsive UI** built with React & Tailwind CSS
- 🔐 **Secure Admin Authentication**
- 🚀 **Production-Ready** with Vercel deployment support

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **i18next** - Internationalization
- **Vite** - Build tool

### Backend
- **Node.js** - Runtime
- **Express 5** - Web framework
- **PostgreSQL** - Database
- **Formidable** - File uploads
- **CORS** - Cross-origin support

### DevOps
- **Vercel** - Deployment platform
- **Git** - Version control

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18 or higher)
- **PostgreSQL** (v14 or higher)
- **Git**

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mohamedmohsendev/harbyeagleexport.git
   cd harbyeagleexport
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   
   Create a `.env` file in the root directory:
   ```env
   # Database
   POSTGRES_URL="postgresql://user:password@host:port/database"
   
   # Optional: Cloudinary (for production)
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

4. **Set up the database:**
   ```bash
   npm run setup-db
   ```

5. **Start development servers:**
   
   **Option 1: Run both frontend and backend:**
   ```bash
   npm run dev:all
   ```
   
   **Option 2: Run separately:**
   ```bash
   # Terminal 1 - Frontend (Vite)
   npm run dev
   
   # Terminal 2 - Backend API
   npm run dev:api
   ```

6. **Access the application:**
   - **Frontend:** http://localhost:5173
   - **Backend API:** http://localhost:3002
   - **Admin Panel:** http://localhost:5173/admin

---

## 📁 Project Structure

```
harbyeagleexport/
├── api/                      # Backend API handlers
│   ├── auth.js              # Authentication
│   ├── products.js          # Product management
│   ├── categories.js        # Category management
│   ├── upload.js            # File upload (local)
│   ├── upload.cloudinary.js # File upload (cloud)
│   └── _lib/                # Shared utilities
├── src/                     # Frontend source
│   ├── components/          # React components
│   ├── pages/              # Page components
│   ├── hooks/              # Custom hooks
│   └── utils/              # Utilities
├── public/                  # Static files
│   └── images/             # Uploaded images
├── database/               # Database schemas & migrations
├── scripts/                # Utility scripts
├── server.dev.js          # Development server
└── vite.config.js         # Vite configuration
```

---

## 🔧 Recent Updates

### ✅ Image Upload Fix (2026-02-02)

**Issue:** Locally uploaded images were not appearing on the frontend.

**Solution:** Added `express.static()` middleware to serve files from the `public/` directory.

**Documentation:**
- 📄 [Complete Fix Documentation](./IMAGE_UPLOAD_FIX.md)
- ⚡ [Quick Fix Guide](./QUICK_FIX_GUIDE.md)
- 🔍 [Troubleshooting Guide](./TROUBLESHOOTING.md)
- 🛡️ [Best Practices](./UPLOAD_BEST_PRACTICES.md)

**Changes:**
```javascript
// server.dev.js - Line 21
app.use(express.static(join(__dirname, 'public')));
```

---

## 🧪 Testing

### Automated Tests

**Test image upload functionality:**
```bash
node test-image-upload.js
```

### Manual Testing

1. **Upload an image** via admin panel
2. **Verify** image appears on frontend
3. **Check** image is accessible at: `http://localhost:3002/images/[filename]`

---

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect repository** to Vercel
2. **Set environment variables** in Vercel dashboard
3. **Deploy** automatically on push

**Important:** For serverless deployment, use cloud storage (Cloudinary) instead of local file storage.

See: [Production Deployment Guide](./IMAGE_UPLOAD_FIX.md#production-deployment)

### VPS/Dedicated Server

1. **Clone repository** on server
2. **Install dependencies:** `npm install`
3. **Set up database** and environment variables
4. **Build frontend:** `npm run build`
5. **Start server:** `npm run server`

**Optional:** Configure Nginx as reverse proxy for better performance.

---

## 📚 Documentation

### Main Documentation
- 📖 [README](./README.md) - This file
- 📊 [Executive Summary](./EXECUTIVE_SUMMARY.md) - Project overview
- 🔗 [Git Setup Guide](./GIT_SETUP_GUIDE.md) - Repository setup (Arabic)

### Image Upload Documentation
- 🔧 [Image Upload Fix](./IMAGE_UPLOAD_FIX.md) - Complete technical documentation
- ⚡ [Quick Fix Guide](./QUICK_FIX_GUIDE.md) - Fast reference
- 🔍 [Troubleshooting](./TROUBLESHOOTING.md) - Problem solving
- 🛡️ [Best Practices](./UPLOAD_BEST_PRACTICES.md) - Implementation guide
- 📚 [Documentation Index](./README_UPLOAD_DOCS.md) - All docs overview

### Database
- 📄 [Schema](./database/schema.sql) - Database structure
- 🌱 [Seed Data](./database/seed_data.sql) - Sample data

---

## 🎯 Features in Detail

### Admin Panel
- ✅ Product CRUD operations
- ✅ Category management
- ✅ Image upload with gallery
- ✅ Message management
- ✅ Analytics dashboard

### Frontend
- ✅ Product catalog with filtering
- ✅ Service pages
- ✅ About & Contact pages
- ✅ Multilingual support (AR/EN)
- ✅ Responsive design
- ✅ SEO optimized

### Backend API
- ✅ RESTful API design
- ✅ PostgreSQL database
- ✅ File upload support
- ✅ CORS enabled
- ✅ Error handling

---

## 🔐 Security

- ✅ Environment variables for sensitive data
- ✅ SQL injection protection (parameterized queries)
- ✅ File upload validation
- ✅ CORS configuration
- ✅ Secure authentication

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/YourFeature`
3. Commit changes: `git commit -m 'Add YourFeature'`
4. Push to branch: `git push origin feature/YourFeature`
5. Open a Pull Request

---

## 📞 Support

If you encounter any issues:

1. Check the [Troubleshooting Guide](./TROUBLESHOOTING.md)
2. Review [Documentation](./README_UPLOAD_DOCS.md)
3. Open an issue on GitHub

---

## 📝 License

This project is **free to use** and does not contain any license restrictions.

---

## 👨‍💻 Developer

**Mohamed Mohsen**
- GitHub: [@mohamedmohsendev](https://github.com/mohamedmohsendev)

---

## 🙏 Acknowledgments

- Original template by [codewithsadee](https://github.com/codewithsadee)
- Built with ❤️ for the logistics industry

---

## 📊 Project Status

- ✅ **Development:** Active
- ✅ **Production:** Ready
- ✅ **Documentation:** Complete
- ✅ **Testing:** Verified

**Last Updated:** 2026-02-02

---

## 🎯 Roadmap

### Completed
- ✅ Image upload fix
- ✅ Complete documentation
- ✅ Automated testing
- ✅ Production deployment guide

### Planned
- 🔄 User authentication system
- 🔄 Advanced analytics
- 🔄 Email notifications
- 🔄 Mobile app

---

**Made with 🦅 by Harby Eagle Export Team**
