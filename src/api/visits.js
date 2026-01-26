const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// Track a visit
export const trackVisit = async (sessionId, pageUrl, referrer) => {
    try {
        const response = await fetch(`${API_URL}/visits/track`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ sessionId, pageUrl, referrer })
        });
        return await response.json();
    } catch (error) {
        console.error('Error tracking visit:', error);
        return { success: false, error: error.message };
    }
};

// Get visitor statistics
export const getVisitorStats = async () => {
    try {
        const response = await fetch(`${API_URL}/visits/stats`);
        return await response.json();
    } catch (error) {
        console.error('Error getting visitor stats:', error);
        return { success: false, error: error.message };
    }
};
