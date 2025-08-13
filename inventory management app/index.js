require('dotenv').config();
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { body, validationResult } = require('express-validator');

const app = express();
app.use(express.json());
app.use(helmet());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

// In-memory data stores
const users = [];
const events = [];

// ...routes will be added here...


const { sendRegistrationEmail } = require('./utils');

// Auth middleware
function authenticate(req, res, next) {
  const authHeader = req.header('Authorization');
  if (!authHeader) return res.status(401).json({ error: 'No token provided' });
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// RBAC middleware
function requireRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) return res.status(403).json({ error: 'Forbidden' });
    next();
  };
}

// Helper: Find event by ID
function findEventById(id) {
  return events.find(e => e.id === Number(id));
}

// GET /events
app.get('/events', authenticate, (req, res) => {
  res.json(events);
});

// POST /events (organizer only)
app.post('/events', authenticate, requireRole('organizer'), [
  body('name').trim().notEmpty(),
  body('date').isISO8601(),
  body('time').trim().notEmpty(),
  body('description').trim().notEmpty()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { name, date, time, description } = req.body;
  const event = {
    id: events.length + 1,
    name,
    date,
    time,
    description,
    organizerId: req.user.id,
    participants: []
  };
  events.push(event);
  res.status(201).json(event);
});

// PUT /events/:id (organizer only)
app.put('/events/:id', authenticate, requireRole('organizer'), [
  body('name').optional().trim().notEmpty(),
  body('date').optional().isISO8601(),
  body('time').optional().trim().notEmpty(),
  body('description').optional().trim().notEmpty()
], (req, res) => {
  const event = findEventById(req.params.id);
  if (!event) return res.status(404).json({ error: 'Event not found' });
  if (event.organizerId !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  Object.assign(event, req.body);
  res.json(event);
});

// DELETE /events/:id (organizer only)
app.delete('/events/:id', authenticate, requireRole('organizer'), (req, res) => {
  const eventIdx = events.findIndex(e => e.id === Number(req.params.id));
  if (eventIdx === -1) return res.status(404).json({ error: 'Event not found' });
  if (events[eventIdx].organizerId !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
  events.splice(eventIdx, 1);
  res.json({ message: 'Event deleted' });
});

// POST /events/:id/register (attendee only)
app.post('/events/:id/register', authenticate, requireRole('attendee'), async (req, res) => {
  const event = findEventById(req.params.id);
  if (!event) return res.status(404).json({ error: 'Event not found' });
  if (event.participants.includes(req.user.id)) {
    return res.status(400).json({ error: 'Already registered' });
  }
  event.participants.push(req.user.id);
  // Send registration email
  const user = users.find(u => u.id === req.user.id);
  await sendRegistrationEmail(user.email, event.name).catch(() => {});
  res.json({ message: 'Registered for event' });
});

// Helper: Find user by email
function findUserByEmail(email) {
  return users.find(u => u.email === email);
}

// POST /register
app.post('/register', [
  body('name').trim().notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 8 }),
  body('role').isIn(['organizer', 'attendee'])
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { name, email, password, role } = req.body;
  if (findUserByEmail(email)) {
    return res.status(400).json({ error: 'User already exists' });
  }
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = { id: users.length + 1, name, email, password: hashedPassword, role };
    users.push(user);
    // Send registration email asynchronously
    sendRegistrationEmail(email, 'Account Registration').catch((e) => console.error('Email error:', e));
    // Issue JWT
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.status(201).json({ token });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// POST /login
app.post('/login', [
  body('email').isEmail(),
  body('password').isLength({ min: 8 })
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { email, password } = req.body;
  const user = findUserByEmail(email);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});


const PORT = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
