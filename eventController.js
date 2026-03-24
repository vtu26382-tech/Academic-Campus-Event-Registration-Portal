const db = require('../config/db');

// Get all events
exports.getEvents = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM events ORDER BY event_date ASC');
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching events' });
    }
};

// Get single event
exports.getEventById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM events WHERE id = ?', [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Event not found' });
        }
        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching event' });
    }
};

// Create a new event
exports.createEvent = async (req, res) => {
    try {
        const { title, description, event_date, event_time, venue, image_url } = req.body;
        const [result] = await db.query(
            'INSERT INTO events (title, description, event_date, event_time, venue, image_url) VALUES (?, ?, ?, ?, ?, ?)',
            [title, description, event_date, event_time, venue, image_url]
        );
        res.status(201).json({ id: result.insertId, message: 'Event created successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error creating event' });
    }
};
