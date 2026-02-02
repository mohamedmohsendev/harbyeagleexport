const API_URL = import.meta.env.VITE_API_URL || "/api";

/**
 * Get all products with category information
 */
export const getProducts = async (filters = {}) => {
  try {
    const response = await fetch(`${API_URL}/products`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return { success: false, error: error.message };
  }
};

/**
 * Get product by ID with specifications
 */
export const getProductById = async (id) => {
  try {
    const response = await fetch(`${API_URL}/products/${id}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching product:", error);
    return { success: false, error: error.message };
  }
};

// Alias for consistency
export const getProduct = getProductById;

/**
 * Upload files to server and return their URLs
 */
const uploadFiles = async (files) => {
  const uploadedUrls = [];

  for (const fileItem of files) {
    try {
      // If it's a string (already a URL), keep it
      if (typeof fileItem === "string") {
        uploadedUrls.push(fileItem);
        continue;
      }

      // If it's an object with isUrl flag (existing URL), keep it
      if (fileItem.isUrl) {
        uploadedUrls.push(fileItem.url);
        continue;
      }

      // Prefer an existing File object
      let fileToUpload = fileItem.file;

      // If preview uses a blob URL and file is missing, try to fetch blob and convert to File
      if (
        !fileToUpload &&
        fileItem.isNew &&
        fileItem.url &&
        fileItem.url.startsWith("blob:")
      ) {
        console.log("🔁 Resolving blob URL to File for upload:", fileItem.url);
        try {
          const blobResp = await fetch(fileItem.url);
          const blob = await blobResp.blob();
          fileToUpload = new File([blob], fileItem.name || "upload", {
            type: blob.type,
          });
        } catch (err) {
          console.error("Failed to fetch blob URL:", err);
        }
      }

      // If still no file, but there's a url, keep it as-is (fallback)
      if (!fileToUpload) {
        if (fileItem.url) {
          uploadedUrls.push(fileItem.url);
          continue;
        } else {
          console.error(
            "No file to upload and no url available for item:",
            fileItem,
          );
          continue;
        }
      }

      // Upload new file
      const formData = new FormData();
      formData.append("file", fileToUpload);

      const response = await fetch(`${API_URL}/upload`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (data.success && data.url) {
        uploadedUrls.push(data.url);
        console.log("✅ File uploaded:", data.url);
      } else {
        console.error("Failed to upload file:", fileItem.name, data);
      }
    } catch (error) {
      console.error("Error uploading file:", error);
    }
  }

  console.log("📤 uploadFiles result:", uploadedUrls);
  return uploadedUrls;
};

/**
 * Create a new product with specifications
 */
export const createProduct = async (productData) => {
  try {
    // Normalize main image: if it's an object, upload if it has a file, otherwise use its url
    if (productData.image_url && typeof productData.image_url === "object") {
      if (productData.image_url.file) {
        const uploadedMain = await uploadFiles([productData.image_url]);
        productData.image_url = uploadedMain[0] || "";
      } else if (productData.image_url.url) {
        productData.image_url = productData.image_url.url;
      }
    }

    // Upload gallery images if they contain any objects (files or urls)
    if (
      Array.isArray(productData.gallery_images) &&
      productData.gallery_images.length > 0
    ) {
      const hasObjects = productData.gallery_images.some(
        (item) => typeof item === "object",
      );
      if (hasObjects) {
        productData.gallery_images = await uploadFiles(
          productData.gallery_images,
        );
      }
    }

    // Upload gallery videos if they contain any objects (files or urls)
    if (
      Array.isArray(productData.gallery_videos) &&
      productData.gallery_videos.length > 0
    ) {
      const hasObjects = productData.gallery_videos.some(
        (item) => typeof item === "object",
      );
      if (hasObjects) {
        productData.gallery_videos = await uploadFiles(
          productData.gallery_videos,
        );
      }
    }

    console.log("📤 Creating product with data:", {
      gallery_images: productData.gallery_images,
      gallery_videos: productData.gallery_videos,
    });

    const response = await fetch(`${API_URL}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(productData),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error creating product:", error);
    return { success: false, error: error.message };
  }
};

/**
 * Update a product
 */
export const updateProduct = async (id, productData) => {
  try {
    // Normalize main image: if it's an object, upload if it has a file, otherwise use its url
    if (productData.image_url && typeof productData.image_url === "object") {
      if (productData.image_url.file) {
        const uploadedMain = await uploadFiles([productData.image_url]);
        productData.image_url = uploadedMain[0] || "";
      } else if (productData.image_url.url) {
        productData.image_url = productData.image_url.url;
      }
    }

    // Upload gallery images if they contain any objects (files or urls)
    if (
      Array.isArray(productData.gallery_images) &&
      productData.gallery_images.length > 0
    ) {
      const hasObjects = productData.gallery_images.some(
        (item) => typeof item === "object",
      );
      if (hasObjects) {
        productData.gallery_images = await uploadFiles(
          productData.gallery_images,
        );
      }
    }

    // Upload gallery videos if they contain any objects (files or urls)
    if (
      Array.isArray(productData.gallery_videos) &&
      productData.gallery_videos.length > 0
    ) {
      const hasObjects = productData.gallery_videos.some(
        (item) => typeof item === "object",
      );
      if (hasObjects) {
        productData.gallery_videos = await uploadFiles(
          productData.gallery_videos,
        );
      }
    }

    console.log("📤 Updating product with data:", {
      gallery_images: productData.gallery_images,
      gallery_videos: productData.gallery_videos,
    });

    const response = await fetch(`${API_URL}/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(productData),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error updating product:", error);
    return { success: false, error: error.message };
  }
};

/**
 * Delete a product
 */
export const deleteProduct = async (id) => {
  try {
    const response = await fetch(`${API_URL}/products/${id}`, {
      method: "DELETE",
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error deleting product:", error);
    return { success: false, error: error.message };
  }
};

/**
 * Get product count
 */
export const getProductCount = async () => {
  try {
    const response = await fetch(`${API_URL}/stats`);
    const data = await response.json();
    if (data.success) {
      return { success: true, count: data.data.products };
    }
    return data;
  } catch (error) {
    console.error("Error getting product count:", error);
    return { success: false, error: error.message };
  }
};
