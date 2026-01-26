-- Create site_visits table for tracking visitor statistics
CREATE TABLE IF NOT EXISTS site_visits (
    id SERIAL PRIMARY KEY,
    ip_address VARCHAR(45),
    user_agent TEXT,
    page_url VARCHAR(500),
    referrer VARCHAR(500),
    session_id VARCHAR(100),
    visited_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(session_id)
);

-- Create index for faster queries
CREATE INDEX idx_visited_at ON site_visits(visited_at);
CREATE INDEX idx_session_id ON site_visits(session_id);
