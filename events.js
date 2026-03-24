const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');

// GET all events
router.get('/', eventController.getEvents);

// GET a single event
router.get('/:id', eventController.getEventById);

// POST create a new event
router.post('/', eventController.createEvent);

module.exports = router;
