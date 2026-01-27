const API_URL = import.meta.env.VITE_API_URL || '/api';

/**
 * Get all messages
 */
export const getMessages = async () => {
    try {
        const response = await fetch(`${API_URL}/messages`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching messages:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Get message by ID
 */
export const getMessage = async (id) => {
    try {
        const response = await fetch(`${API_URL}/messages/${id}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching message:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Create a new message (from contact form)
 */
export const createMessage = async (messageData) => {
    try {
        const response = await fetch(`${API_URL}/messages`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(messageData),
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error creating message:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Mark message as read
 */
export const markMessageAsRead = async (id) => {
    try {
        // Try with action query parameter first
        let response = await fetch(`${API_URL}/messages/${id}?action=read`, {
            method: 'PUT',
        });
        
        // If that fails, try with body
        if (!response.ok) {
            response = await fetch(`${API_URL}/messages/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ is_read: true }),
            });
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error marking message as read:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Delete a message
 */
export const deleteMessage = async (id) => {
    try {
        const response = await fetch(`${API_URL}/messages/${id}`, {
            method: 'DELETE',
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error deleting message:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Get unread messages count
 */
export const getUnreadCount = async () => {
    try {
        const response = await fetch(`${API_URL}/messages`);
        const data = await response.json();
        if (data.success) {
            const unreadCount = data.data.filter(m => !m.is_read).length;
            return { success: true, count: unreadCount };
        }
        return data;
    } catch (error) {
        console.error('Error getting unread count:', error);
        return { success: false, error: error.message };
    }
};
