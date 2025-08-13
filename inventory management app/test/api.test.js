jest.mock('nodemailer', () => ({
  createTransport: () => ({
    sendMail: jest.fn().mockResolvedValue(true)
  })
}));
describe('Virtual Event Management API', () => {
const request = require('supertest');
const app = require('../index');

let attendeeToken, organizerToken, eventId;

  it('should register an attendee', async () => {
    const res = await request(app)
      .post('/register')
      .send({ name: 'Attendee', email: 'attendee@example.com', password: 'Password123!', role: 'attendee' });
    expect(res.statusCode).toBe(201);
    expect(res.body.token).toBeDefined();
    attendeeToken = res.body.token;
  });

  it('should register an organizer', async () => {
    const res = await request(app)
      .post('/register')
      .send({ name: 'Organizer', email: 'organizer@example.com', password: 'Password123!', role: 'organizer' });
    expect(res.statusCode).toBe(201);
    expect(res.body.token).toBeDefined();
    organizerToken = res.body.token;
  });

  it('should login attendee', async () => {
    const res = await request(app)
      .post('/login')
      .send({ email: 'attendee@example.com', password: 'Password123!' });
    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  it('should login organizer', async () => {
    const res = await request(app)
      .post('/login')
      .send({ email: 'organizer@example.com', password: 'Password123!' });
    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  it('organizer should create an event', async () => {
    const res = await request(app)
      .post('/events')
      .set('Authorization', `Bearer ${organizerToken}`)
      .send({ name: 'Test Event', date: '2025-08-13', time: '18:00', description: 'A test event.' });
    expect(res.statusCode).toBe(201);
    expect(res.body.id).toBeDefined();
    eventId = res.body.id;
  });

  it('organizer should update the event', async () => {
    const res = await request(app)
      .put(`/events/${eventId}`)
      .set('Authorization', `Bearer ${organizerToken}`)
      .send({ description: 'Updated description.' });
    expect(res.statusCode).toBe(200);
    expect(res.body.description).toBe('Updated description.');
  });

  it('attendee should register for the event', async () => {
    const res = await request(app)
      .post(`/events/${eventId}/register`)
      .set('Authorization', `Bearer ${attendeeToken}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Registered for event');
  });

  it('organizer should delete the event', async () => {
    const res = await request(app)
      .delete(`/events/${eventId}`)
      .set('Authorization', `Bearer ${organizerToken}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Event deleted');
  });
});
