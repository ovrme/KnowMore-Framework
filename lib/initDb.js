import pool from './db';

export async function initializeDatabase() {
    const connection = await pool.getConnection();

    try {
        console.log('🔄 Creating database tables...');

        // Site Content Table
        await connection.query(`
      CREATE TABLE IF NOT EXISTS site_content (
        id INT AUTO_INCREMENT PRIMARY KEY,
        section VARCHAR(100) UNIQUE NOT NULL,
        title VARCHAR(500),
        subtitle TEXT,
        description TEXT,
        content_json TEXT,
        image_url VARCHAR(500),
        button_text VARCHAR(100),
        button_link VARCHAR(255),
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

        // Destinations table
        await connection.query(`
      CREATE TABLE IF NOT EXISTS destinations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        image_url VARCHAR(500),
        category VARCHAR(100),
        location VARCHAR(255),
        is_featured BOOLEAN DEFAULT FALSE,
        display_order INT DEFAULT 0,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

        // Activities table
        await connection.query(`
      CREATE TABLE IF NOT EXISTS activities (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        image_url VARCHAR(500),
        category VARCHAR(100),
        display_order INT DEFAULT 0,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

        // Partners table
        await connection.query(`
      CREATE TABLE IF NOT EXISTS partners (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        logo_url VARCHAR(500),
        website VARCHAR(255),
        display_order INT DEFAULT 0,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

        console.log('✅ Tables created successfully!');

        // Insert default site content
        await connection.query(`
      INSERT IGNORE INTO site_content (section, title, subtitle, description, button_text, button_link) VALUES
      ('hero', 'Discover the Kingdom of Wonder', 'Ancient Temples • Rich Heritage • Breathtaking Landscapes', NULL, 'Explore Cambodia', '#destinations'),
      ('about', 'Discover Cambodia', 'Explore the ancient temples, rich culture, and breathtaking landscapes of the Kingdom of Wonder.', 'From the majestic Angkor Wat to pristine beaches and vibrant cities, Cambodia offers unforgettable experiences for every traveler.', 'Learn More', '/about'),
      ('activities_heading', 'Journeys Across Cambodia', 'Explore diverse travel styles across Cambodia', NULL, NULL, NULL),
      ('banner', 'Let''s Make Your Next Holiday Amazing', 'Discover the wonders of Cambodia with us', NULL, 'Start Planning', '/contact'),
      ('footer', NULL, 'Discover the Kingdom of Wonder with unforgettable experiences across Cambodia', NULL, NULL, NULL),
      ('footer_copyright', 'Copyright © 2026 KnowMore Cambodia. All Rights Reserved.', NULL, NULL, NULL, NULL)
    `);

        console.log('✅ Default content inserted!');

        // Insert sample destinations
        await connection.query(`
      INSERT IGNORE INTO destinations (id, title, description, image_url, category, location, is_featured, display_order, is_active) VALUES
      (1, 'Angkor Wat', 'Discover the ancient temple complex and UNESCO World Heritage site that stands as a testament to Cambodia''s rich history and architectural brilliance.', '/images/angkorwat.jpg', 'cultural', 'Siem Reap', TRUE, 1, TRUE),
      (2, 'Phnom Penh', 'Explore Cambodia''s vibrant capital city, where tradition meets modernity along the beautiful Mekong River waterfront.', '/images/pp.jpg', 'city', 'Phnom Penh', TRUE, 2, TRUE),
      (3, 'Siem Reap', 'The gateway to Angkor temples, offering a perfect blend of ancient wonders and modern amenities for travelers.', '/images/siemreap.jpg', 'cultural', 'Siem Reap', FALSE, 3, TRUE)
    `);

        console.log('✅ Sample destinations inserted!');

        // Insert sample activities
        await connection.query(`
      INSERT IGNORE INTO activities (id, title, description, image_url, category, display_order, is_active) VALUES
      (1, 'Cultural Tourism', 'Explore ancient temples and rich heritage', '/images/culture.jpg', 'culture', 1, TRUE),
      (2, 'Nature & Adventure', 'Discover natural wonders and outdoor activities', '/images/nature.jpg', 'adventure', 2, TRUE),
      (3, 'Beach & Island', 'Relax on pristine beaches and tropical islands', '/images/beach.jpg', 'beach', 3, TRUE),
      (4, 'Food & Local Life', 'Experience authentic Cambodian cuisine and culture', '/images/food.jpg', 'food', 4, TRUE)
    `);

        console.log('✅ Sample activities inserted!');

        // Insert sample partners
        await connection.query(`
      INSERT IGNORE INTO partners (id, name, logo_url, website, display_order, is_active) VALUES
      (1, 'RUPP University', '/images/rupp-logo.png', 'https://rupp.edu.kh', 1, TRUE),
      (2, 'Faculty of Engineering', '/images/logo-fe.c04ca1d6-4b48efc6.svg', 'https://fe.rupp.edu.kh', 2, TRUE),
      (3, 'ITE Department', '/images/ite-logo.png', 'https://ite.rupp.edu.kh', 3, TRUE)
    `);

        console.log('✅ Sample partners inserted!');
        console.log('🎉 Database initialization complete!');

    } catch (error) {
        console.error('❌ Error initializing database:', error);
        throw error;
    } finally {
        connection.release();
    }
}