import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import {
  getProduct,
  createProduct,
  updateProduct,
} from "../../../api/products";
import { getCategories } from "../../../api/categories";
import MediaUploader from "../../../components/admin/MediaUploader";

const ProductFormModal = ({ isOpen, productId, onClose, onSuccess }) => {
  const { t, i18n } = useTranslation();
  const isEdit = Boolean(productId);

  const [formData, setFormData] = useState({
    name_ar: "",
    name_en: "",
    slug: "",
    category_id: "",
    emoji: "",
    description_ar: "",
    description_en: "",
    short_description_ar: "",
    short_description_en: "",
    image_url: "",
    gallery_images: [],
    gallery_videos: [],
    is_featured: false,
    is_active: true,
    specifications: [],
    benefits: [],
    export_info: [],
  });

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      loadCategories();
      if (isEdit) {
        loadProduct();
      } else {
        // Reset form for new product
        setFormData({
          name_ar: "",
          name_en: "",
          slug: "",
          category_id: "",
          emoji: "",
          description_ar: "",
          description_en: "",
          short_description_ar: "",
          short_description_en: "",
          image_url: "",
          gallery_images: [],
          gallery_videos: [],
          is_featured: false,
          is_active: true,
          specifications: [],
          benefits: [],
          export_info: [],
        });
      }
    }
  }, [isOpen, productId]);

  const loadCategories = async () => {
    const result = await getCategories();
    if (result.success) {
      setCategories(result.data);
    }
  };

  const loadProduct = async () => {
    setLoading(true);
    const result = await getProduct(productId);
    if (result.success) {
      console.log("Product data loaded:", result.data);

      // Prepare form data with proper defaults
      const productData = {
        ...result.data,
        specifications: Array.isArray(result.data.specifications)
          ? result.data.specifications
          : [],
        benefits: Array.isArray(result.data.benefits)
          ? result.data.benefits
          : [],
        export_info: Array.isArray(result.data.export_info)
          ? result.data.export_info
          : [],
        // Convert URL strings to media objects for MediaUploader
        gallery_images: Array.isArray(result.data.gallery_images)
          ? result.data.gallery_images.map((url) => ({
              url,
              isUrl: true,
              name: url.split("/").pop(),
            }))
          : [],
        gallery_videos: Array.isArray(result.data.gallery_videos)
          ? result.data.gallery_videos.map((url) => ({
              url,
              isUrl: true,
              name: url.split("/").pop(),
              type: "video/url",
            }))
          : [],
        category_id: result.data.category_id || "",
        emoji: result.data.emoji || "",
        image_url: result.data.image_url || "",
        is_featured: Boolean(result.data.is_featured),
        is_active: Boolean(result.data.is_active),
      };

      console.log("Setting form data:", productData);
      setFormData(productData);
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (name === "name_en" && !isEdit) {
      const slug = value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      setFormData((prev) => ({ ...prev, slug }));
    }
  };

  // Specifications Management
  const addSpecification = () => {
    setFormData((prev) => ({
      ...prev,
      specifications: [
        ...prev.specifications,
        { key_ar: "", key_en: "", value_ar: "", value_en: "" },
      ],
    }));
  };

  const removeSpecification = (index) => {
    setFormData((prev) => ({
      ...prev,
      specifications: prev.specifications.filter((_, i) => i !== index),
    }));
  };

  const updateSpecification = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      specifications: prev.specifications.map((spec, i) =>
        i === index ? { ...spec, [field]: value } : spec,
      ),
    }));
  };

  // Benefits Management
  const addBenefit = () => {
    setFormData((prev) => ({
      ...prev,
      benefits: [
        ...prev.benefits,
        { title_ar: "", title_en: "", desc_ar: "", desc_en: "" },
      ],
    }));
  };

  const removeBenefit = (index) => {
    setFormData((prev) => ({
      ...prev,
      benefits: prev.benefits.filter((_, i) => i !== index),
    }));
  };

  const updateBenefit = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      benefits: prev.benefits.map((benefit, i) =>
        i === index ? { ...benefit, [field]: value } : benefit,
      ),
    }));
  };

  // Export Info Management
  const addExportInfo = () => {
    setFormData((prev) => ({
      ...prev,
      export_info: [...prev.export_info, ""],
    }));
  };

  const removeExportInfo = (index) => {
    setFormData((prev) => ({
      ...prev,
      export_info: prev.export_info.filter((_, i) => i !== index),
    }));
  };

  const updateExportInfo = (index, value) => {
    setFormData((prev) => ({
      ...prev,
      export_info: prev.export_info.map((info, i) =>
        i === index ? value : info,
      ),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = isEdit
      ? await updateProduct(productId, formData)
      : await createProduct(formData);

    if (result.success) {
      onSuccess();
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        />

        {/* Modal */}
        <div className="flex min-h-screen items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white dark:bg-dark-800 rounded-2xl shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 bg-white dark:bg-dark-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-dark-900 dark:text-white">
                {isEdit
                  ? i18n.language === "ar"
                    ? "تعديل منتج"
                    : "Edit Product"
                  : i18n.language === "ar"
                    ? "إضافة منتج جديد"
                    : "Add New Product"}
              </h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {loading && isEdit ? (
                <div className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto"></div>
                    <p className="mt-4 text-gray-600 dark:text-gray-400">
                      جاري تحميل البيانات...
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  {error && (
                    <div className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg">
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          الاسم (عربي) *
                        </label>
                        <input
                          type="text"
                          name="name_ar"
                          value={formData.name_ar}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Name (English) *
                        </label>
                        <input
                          type="text"
                          name="name_en"
                          value={formData.name_en}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Slug
                        </label>
                        <input
                          type="text"
                          name="slug"
                          value={formData.slug}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-dark-700 text-dark-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                          readOnly={isEdit}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          الفئة *
                        </label>
                        <select
                          name="category_id"
                          value={formData.category_id}
                          onChange={(e) => {
                            const selectedCategory = categories.find(
                              (c) => c.id == e.target.value,
                            );
                            setFormData((prev) => ({
                              ...prev,
                              category_id: e.target.value,
                              emoji: selectedCategory?.emoji || prev.emoji,
                            }));
                          }}
                          required
                          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        >
                          <option value="">-- اختر الفئة --</option>
                          {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.emoji || ""}{" "}
                              {i18n.language === "ar"
                                ? cat.name_ar
                                : cat.name_en}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Main Product Image */}
                    <div className="space-y-2">
                      <MediaUploader
                        media={
                          formData.image_url
                            ? typeof formData.image_url === "string"
                              ? [
                                  {
                                    url: formData.image_url,
                                    isUrl: true,
                                    name: formData.image_url.split("/").pop(),
                                  },
                                ]
                              : [formData.image_url]
                            : []
                        }
                        onChange={(media) => {
                          const item = media.length > 0 ? media[0] : "";
                          setFormData((prev) => ({ ...prev, image_url: item }));
                        }}
                        type="images"
                        maxFiles={1}
                        label="الصورة الرئيسية للمنتج *"
                      />
                    </div>

                    {/* Gallery Images */}
                    <div className="space-y-2">
                      <MediaUploader
                        media={
                          Array.isArray(formData.gallery_images)
                            ? formData.gallery_images
                            : []
                        }
                        onChange={(media) => {
                          // Keep the full media objects (with file property) for upload
                          setFormData((prev) => ({
                            ...prev,
                            gallery_images: media,
                          }));
                        }}
                        type="images"
                        maxFiles={10}
                        label="معرض الصور (صور إضافية)"
                      />
                    </div>

                    {/* Gallery Videos */}
                    <div className="space-y-2">
                      <MediaUploader
                        media={
                          Array.isArray(formData.gallery_videos)
                            ? formData.gallery_videos
                            : []
                        }
                        onChange={(media) => {
                          // Keep the full media objects (with file property) for upload
                          setFormData((prev) => ({
                            ...prev,
                            gallery_videos: media,
                          }));
                        }}
                        type="videos"
                        maxFiles={5}
                        label="معرض الفيديوهات (YouTube, Vimeo, أو روابط مباشرة)"
                      />
                    </div>

                    {/* Descriptions - Compact */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <textarea
                        name="short_description_ar"
                        value={formData.short_description_ar}
                        onChange={handleChange}
                        placeholder="وصف قصير (عربي)"
                        rows="2"
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white focus:ring-2 focus:ring-yellow-500"
                      />
                      <textarea
                        name="short_description_en"
                        value={formData.short_description_en}
                        onChange={handleChange}
                        placeholder="Short Description (English)"
                        rows="2"
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-900 text-dark-900 dark:text-white focus:ring-2 focus:ring-yellow-500"
                      />
                    </div>

                    {/* Specifications - Compact */}
                    <details className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <summary className="font-semibold cursor-pointer flex justify-between items-center">
                        <span>
                          {i18n.language === "ar"
                            ? `المواصفات (${formData.specifications.length})`
                            : `Specifications (${formData.specifications.length})`}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            addSpecification();
                          }}
                          className="px-3 py-1 bg-green-500 text-white rounded text-sm"
                        >
                          +
                        </button>
                      </summary>
                      <div className="mt-4 space-y-2">
                        {formData.specifications.map((spec, index) => (
                          <div
                            key={index}
                            className="grid grid-cols-5 gap-2 p-2 bg-gray-50 dark:bg-dark-700 rounded"
                          >
                            <input
                              type="text"
                              placeholder="مفتاح"
                              value={spec.key_ar}
                              onChange={(e) =>
                                updateSpecification(
                                  index,
                                  "key_ar",
                                  e.target.value,
                                )
                              }
                              className="px-2 py-1 rounded border text-sm dark:bg-dark-900"
                            />
                            <input
                              type="text"
                              placeholder="Key"
                              value={spec.key_en}
                              onChange={(e) =>
                                updateSpecification(
                                  index,
                                  "key_en",
                                  e.target.value,
                                )
                              }
                              className="px-2 py-1 rounded border text-sm dark:bg-dark-900"
                            />
                            <input
                              type="text"
                              placeholder="قيمة"
                              value={spec.value_ar}
                              onChange={(e) =>
                                updateSpecification(
                                  index,
                                  "value_ar",
                                  e.target.value,
                                )
                              }
                              className="px-2 py-1 rounded border text-sm dark:bg-dark-900"
                            />
                            <input
                              type="text"
                              placeholder="Value"
                              value={spec.value_en}
                              onChange={(e) =>
                                updateSpecification(
                                  index,
                                  "value_en",
                                  e.target.value,
                                )
                              }
                              className="px-2 py-1 rounded border text-sm dark:bg-dark-900"
                            />
                            <button
                              type="button"
                              onClick={() => removeSpecification(index)}
                              className="px-2 py-1 bg-red-500 text-white rounded text-sm"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    </details>

                    {/* Benefits - Compact */}
                    <details className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <summary className="font-semibold cursor-pointer flex justify-between items-center">
                        <span>
                          {i18n.language === "ar"
                            ? `الفوائد (${formData.benefits.length})`
                            : `Benefits (${formData.benefits.length})`}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            addBenefit();
                          }}
                          className="px-3 py-1 bg-green-500 text-white rounded text-sm"
                        >
                          +
                        </button>
                      </summary>
                      <div className="mt-4 space-y-2">
                        {formData.benefits.map((benefit, index) => (
                          <div
                            key={index}
                            className="p-2 bg-gray-50 dark:bg-dark-700 rounded space-y-2"
                          >
                            <div className="flex justify-between">
                              <span className="text-sm font-semibold">
                                فائدة #{index + 1}
                              </span>
                              <button
                                type="button"
                                onClick={() => removeBenefit(index)}
                                className="text-red-500 text-sm"
                              >
                                حذف
                              </button>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <input
                                type="text"
                                placeholder="عنوان"
                                value={benefit.title_ar}
                                onChange={(e) =>
                                  updateBenefit(
                                    index,
                                    "title_ar",
                                    e.target.value,
                                  )
                                }
                                className="px-2 py-1 rounded border text-sm dark:bg-dark-900"
                              />
                              <input
                                type="text"
                                placeholder="Title"
                                value={benefit.title_en}
                                onChange={(e) =>
                                  updateBenefit(
                                    index,
                                    "title_en",
                                    e.target.value,
                                  )
                                }
                                className="px-2 py-1 rounded border text-sm dark:bg-dark-900"
                              />
                              <textarea
                                placeholder="وصف"
                                value={benefit.desc_ar}
                                onChange={(e) =>
                                  updateBenefit(
                                    index,
                                    "desc_ar",
                                    e.target.value,
                                  )
                                }
                                rows="2"
                                className="px-2 py-1 rounded border text-sm dark:bg-dark-900"
                              />
                              <textarea
                                placeholder="Description"
                                value={benefit.desc_en}
                                onChange={(e) =>
                                  updateBenefit(
                                    index,
                                    "desc_en",
                                    e.target.value,
                                  )
                                }
                                rows="2"
                                className="px-2 py-1 rounded border text-sm dark:bg-dark-900"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </details>

                    {/* Export Info - Compact */}
                    <details className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <summary className="font-semibold cursor-pointer flex justify-between items-center">
                        <span>
                          {i18n.language === "ar"
                            ? `معلومات التصدير (${formData.export_info.length})`
                            : `Export Info (${formData.export_info.length})`}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            addExportInfo();
                          }}
                          className="px-3 py-1 bg-green-500 text-white rounded text-sm"
                        >
                          +
                        </button>
                      </summary>
                      <div className="mt-4 space-y-2">
                        {formData.export_info.map((info, index) => (
                          <div key={index} className="flex gap-2">
                            <input
                              type="text"
                              placeholder="معلومة"
                              value={info}
                              onChange={(e) =>
                                updateExportInfo(index, e.target.value)
                              }
                              className="flex-1 px-3 py-2 rounded border dark:bg-dark-900"
                            />
                            <button
                              type="button"
                              onClick={() => removeExportInfo(index)}
                              className="px-3 py-2 bg-red-500 text-white rounded"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    </details>

                    {/* Checkboxes */}
                    <div className="flex space-x-6 rtl:space-x-reverse">
                      <label className="flex items-center space-x-2 rtl:space-x-reverse cursor-pointer">
                        <input
                          type="checkbox"
                          name="is_featured"
                          checked={formData.is_featured}
                          onChange={handleChange}
                          className="w-5 h-5 text-yellow-500 rounded"
                        />
                        <span className="text-sm font-semibold">منتج مميز</span>
                      </label>
                      <label className="flex items-center space-x-2 rtl:space-x-reverse cursor-pointer">
                        <input
                          type="checkbox"
                          name="is_active"
                          checked={formData.is_active}
                          onChange={handleChange}
                          className="w-5 h-5 text-yellow-500 rounded"
                        />
                        <span className="text-sm font-semibold">نشط</span>
                      </label>
                    </div>

                    {/* Footer Buttons */}
                    <div className="sticky bottom-0 bg-white dark:bg-dark-800 border-t border-gray-200 dark:border-gray-700 -mx-6 -mb-6 px-6 py-4 flex space-x-4 rtl:space-x-reverse">
                      <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-semibold transition-colors disabled:opacity-50"
                      >
                        {loading
                          ? i18n.language === "ar"
                            ? "جاري الحفظ..."
                            : "Saving..."
                          : i18n.language === "ar"
                            ? "حفظ"
                            : "Save"}
                      </button>
                      <button
                        type="button"
                        onClick={onClose}
                        className="px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold transition-colors"
                      >
                        {i18n.language === "ar" ? "إلغاء" : "Cancel"}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};

export default ProductFormModal;
