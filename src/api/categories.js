const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

/**
 * Get all categories
 */
export const getCategories = async () => {
    try {
        const response = await fetch(`${API_URL}/categories`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching categories:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Get category by ID
 */
export const getCategory = async (id) => {
    try {
        const response = await fetch(`${API_URL}/categories/${id}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching category:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Get category by ID
 */
export const getCategoryById = async (id) => {
    try {
        const response = await fetch(`${API_URL}/categories/${id}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching category:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Create a new category
 */
export const createCategory = async (categoryData) => {
    try {
        const response = await fetch(`${API_URL}/categories`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(categoryData),
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error creating category:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Update a category
 */
export const updateCategory = async (id, categoryData) => {
    try {
        const response = await fetch(`${API_URL}/categories/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(categoryData),
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error updating category:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Delete a category
 */
export const deleteCategory = async (id) => {
    try {
        const response = await fetch(`${API_URL}/categories/${id}`, {
            method: 'DELETE',
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error deleting category:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Get category count
 */
export const getCategoryCount = async () => {
    try {
        const response = await fetch(`${API_URL}/stats`);
        const data = await response.json();
        if (data.success) {
            return { success: true, count: data.data.categories };
        }
        return data;
    } catch (error) {
        console.error('Error getting category count:', error);
        return { success: false, error: error.message };
    }
};
