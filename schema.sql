CREATE DATABASE IF NOT EXISTS academicevents;
USE academicevents;

CREATE TABLE IF NOT EXISTS events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    event_date DATE NOT NULL,
    event_time TIME NOT NULL,
    venue VARCHAR(255) NOT NULL,
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    event_id INT NOT NULL,
    student_name VARCHAR(255) NOT NULL,
    student_id VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
);

-- Seed some sample events
INSERT INTO events (title, description, event_date, event_time, venue, image_url) VALUES 
('Spring Tech Symposium', 'A gathering of tech enthusiasts to showcase their innovative projects and ideas.', '2026-04-15', '10:00:00', 'Main Auditorium', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'),
('Campus Hackathon 2026', 'A 24-hour coding challenge aimed at solving real-world campus problems.', '2026-05-20', '09:00:00', 'Computer Science Building', 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'),
('Career Fair', 'Meet with top employers from various industries looking to hire fresh graduates.', '2026-06-10', '11:00:00', 'Student Center', 'https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80');
