const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

/**
 * Get all products with category information
 */
export const getProducts = async (filters = {}) => {
    try {
        const response = await fetch(`${API_URL}/products`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching products:', error);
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
        console.error('Error fetching product:', error);
        return { success: false, error: error.message };
    }
};

// Alias for consistency
export const getProduct = getProductById;

/**
 * Create a new product with specifications
 */
export const createProduct = async (productData) => {
    try {
        const response = await fetch(`${API_URL}/products`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(productData),
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error creating product:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Update a product
 */
export const updateProduct = async (id, productData) => {
    try {
        const response = await fetch(`${API_URL}/products/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(productData),
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error updating product:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Delete a product
 */
export const deleteProduct = async (id) => {
    try {
        const response = await fetch(`${API_URL}/products/${id}`, {
            method: 'DELETE',
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error deleting product:', error);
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
        console.error('Error getting product count:', error);
        return { success: false, error: error.message };
    }
};
