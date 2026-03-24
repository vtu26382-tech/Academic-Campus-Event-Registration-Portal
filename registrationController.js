const db = require('../config/db');

exports.registerForEvent = async (req, res) => {
    try {
        const { event_id, student_name, student_id, email } = req.body;
        
        // Basic validation
        if (!event_id || !student_name || !student_id || !email) {
            return res.status(400).json({ message: 'All fields are required.' });
        }

        // Check if event exists
        const [events] = await db.query('SELECT id FROM events WHERE id = ?', [event_id]);
        if (events.length === 0) {
            return res.status(404).json({ message: 'Event not found' });
        }

        // Check if already registered
        const [existing] = await db.query('SELECT id FROM registrations WHERE event_id = ? AND email = ?', [event_id, email]);
        if (existing.length > 0) {
            return res.status(400).json({ message: 'You have already registered for this event with this email.' });
        }

        const [result] = await db.query(
            'INSERT INTO registrations (event_id, student_name, student_id, email) VALUES (?, ?, ?, ?)',
            [event_id, student_name, student_id, email]
        );
        
        res.status(201).json({ id: result.insertId, message: 'Registration successful!' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during registration' });
    }
};
