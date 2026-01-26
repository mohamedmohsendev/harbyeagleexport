-- Admin Users Table Schema
-- This table stores admin user credentials and information

CREATE TABLE IF NOT EXISTS admin_users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'admin',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for faster email lookup
CREATE INDEX IF NOT EXISTS idx_admin_users_email ON admin_users(email);

-- Insert default admin user (م/ سامح علي)
-- Password: HarpyEagle@2026! (you should hash this in production)
INSERT INTO admin_users (name, email, password, role) VALUES
('م/ سامح علي', 'samehali20172017@gmail.com', 'HarpyEagle@2026!', 'admin')
ON CONFLICT (email) DO NOTHING;
