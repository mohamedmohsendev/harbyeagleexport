-- Contact Messages Table Schema
-- Run this in NeonDB Console to create the messages table

CREATE TABLE IF NOT EXISTS contact_messages (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_messages_is_read ON contact_messages(is_read);
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON contact_messages(created_at DESC);

-- Insert sample message for testing
INSERT INTO contact_messages (name, email, phone, message, is_read) VALUES
('أحمد محمد', 'ahmed@example.com', '+201234567890', 'مرحباً، أريد الاستفسار عن خدمات الشحن الجوي.', false),
('John Smith', 'john@example.com', '+201987654321', 'Hello, I would like to know more about your export services.', true),
('سارة علي', 'sara@example.com', '+201555555555', 'هل يمكنكم شحن منتجات زراعية إلى أوروبا؟', false);
