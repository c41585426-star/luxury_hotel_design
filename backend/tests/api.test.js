import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';

process.env.JWT_SECRET = process.env.JWT_SECRET || 'test_jwt_secret_key_for_haveli_backend_tests_12345';
process.env.NODE_ENV = 'test';
process.env.CLIENT_ORIGIN = 'http://localhost:5173';

const { createApp } = await import('../src/app.js');
const { seedDatabaseIfEmpty } = await import('../src/seed/seedData.js');

let mongoServer;
let app;
let userToken;
let secondUserToken;
let createdTaskId;
let createdBookingId;

before(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
  await seedDatabaseIfEmpty();
  app = createApp();
});

after(async () => {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
  }
});

describe('The Haveli Backend API', () => {
  it('GET /api/health returns connected status', async () => {
    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.database, 'connected');
  });

  it('allows CORS for configured frontend origin', async () => {
    const res = await request(app)
      .get('/api/health')
      .set('Origin', 'http://localhost:5173');
    assert.equal(res.status, 200);
    assert.equal(res.headers['access-control-allow-origin'], 'http://localhost:5173');
  });

  it('registers, logs in, and fetches current user profile with password hashing', async () => {
    const regRes = await request(app).post('/api/auth/register').send({
      name: 'Maharani Devika',
      email: 'devika@example.com',
      password: 'RoyalPassword123',
      phone: '+91 9876543210',
    });

    assert.equal(regRes.status, 201);
    assert.equal(regRes.body.success, true);
    assert.ok(regRes.body.token);
    assert.equal(regRes.body.user.email, 'devika@example.com');
    assert.equal(regRes.body.user.password, undefined);

    const dupRes = await request(app).post('/api/auth/register').send({
      name: 'Duplicate',
      email: 'devika@example.com',
      password: 'RoyalPassword123',
    });
    assert.equal(dupRes.status, 409);

    const badLogin = await request(app).post('/api/auth/login').send({
      email: 'devika@example.com',
      password: 'WrongPassword',
    });
    assert.equal(badLogin.status, 401);

    const loginRes = await request(app).post('/api/auth/login').send({
      email: 'devika@example.com',
      password: 'RoyalPassword123',
    });
    assert.equal(loginRes.status, 200);
    assert.ok(loginRes.body.token);
    userToken = loginRes.body.token;

    const meRes = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${userToken}`);
    assert.equal(meRes.status, 200);
    assert.equal(meRes.body.user.name, 'Maharani Devika');

    const unauthMe = await request(app).get('/api/auth/me');
    assert.equal(unauthMe.status, 401);

    const reg2 = await request(app).post('/api/auth/register').send({
      name: 'Vikram Singh',
      email: 'vikram@example.com',
      password: 'RoyalPassword456',
    });
    assert.equal(reg2.status, 201);
    secondUserToken = reg2.body.token;
  });

  it('supports authenticated Task CRUD with validation and ownership authorization', async () => {
    const unauth = await request(app).get('/api/tasks');
    assert.equal(unauth.status, 401);

    const invalidTask = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ title: 'A' });
    assert.equal(invalidTask.status, 400);

    const createRes = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        title: 'Arrange vintage Rolls-Royce airport pickup',
        description: 'Flight AI 471 arriving at 2:30 PM',
        category: 'concierge',
        priority: 'high',
        dueDate: '2026-12-01',
      });
    assert.equal(createRes.status, 201);
    createdTaskId = createRes.body.task._id;

    const listRes = await request(app)
      .get('/api/tasks?status=pending')
      .set('Authorization', `Bearer ${userToken}`);
    assert.equal(listRes.status, 200);
    assert.equal(listRes.body.count, 1);

    const forbiddenGet = await request(app)
      .get(`/api/tasks/${createdTaskId}`)
      .set('Authorization', `Bearer ${secondUserToken}`);
    assert.equal(forbiddenGet.status, 403);

    const patchRes = await request(app)
      .patch(`/api/tasks/${createdTaskId}`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ status: 'in_progress' });
    assert.equal(patchRes.status, 200);
    assert.equal(patchRes.body.task.status, 'in_progress');

    const putRes = await request(app)
      .put(`/api/tasks/${createdTaskId}`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ status: 'completed', priority: 'medium' });
    assert.equal(putRes.status, 200);
    assert.equal(putRes.body.task.status, 'completed');

    const delRes = await request(app)
      .delete(`/api/tasks/${createdTaskId}`)
      .set('Authorization', `Bearer ${userToken}`);
    assert.equal(delRes.status, 200);

    const missingGet = await request(app)
      .get(`/api/tasks/${createdTaskId}`)
      .set('Authorization', `Bearer ${userToken}`);
    assert.equal(missingGet.status, 404);
  });

  it('serves seeded hotel catalog endpoints (rooms, dining, overview)', async () => {
    const roomsRes = await request(app).get('/api/rooms');
    assert.equal(roomsRes.status, 200);
    assert.equal(roomsRes.body.count, 4);

    const filteredRooms = await request(app).get('/api/rooms?category=lake-view');
    assert.equal(filteredRooms.status, 200);
    assert.equal(filteredRooms.body.count, 1);
    assert.equal(filteredRooms.body.rooms[0].name, 'Premium Room');

    const roomDetail = await request(app).get('/api/rooms/deluxe-room');
    assert.equal(roomDetail.status, 200);
    assert.equal(roomDetail.body.room.name, 'Deluxe Room');

    const venuesRes = await request(app).get('/api/dining/venues');
    assert.equal(venuesRes.status, 200);
    assert.equal(venuesRes.body.count, 4);

    const culRes = await request(app).get('/api/dining/experiences');
    assert.equal(culRes.status, 200);
    assert.equal(culRes.body.count, 3);

    const overviewRes = await request(app).get('/api/hotel/overview');
    assert.equal(overviewRes.status, 200);
    assert.ok(Array.isArray(overviewRes.body.content.offers));
    assert.ok(Array.isArray(overviewRes.body.content.reviews));
  });

  it('creates and retrieves room bookings, dining reservations, and enquiries', async () => {
    const bookRes = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        title: 'The Mewar Royal Suite',
        rate: '₹14,999 / night',
        guestName: 'Maharani Devika',
        contact: 'devika@example.com',
        checkIn: '2026-12-01',
        checkOut: '2026-12-04',
        guests: '2 Adults',
      });
    assert.equal(bookRes.status, 201);
    createdBookingId = bookRes.body.booking._id;

    const myBookings = await request(app)
      .get('/api/bookings')
      .set('Authorization', `Bearer ${userToken}`);
    assert.equal(myBookings.status, 200);
    assert.equal(myBookings.body.count, 1);

    const diningRes = await request(app)
      .post('/api/dining/reservations')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        venue: 'Sheesh Mahal',
        date: '2026-12-02',
        time: '07:30 PM',
        partySize: '2 Guests',
        seatingPreference: 'lake',
        guestName: 'Maharani Devika',
      });
    assert.equal(diningRes.status, 201);

    const enqRes = await request(app)
      .post('/api/enquiries')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        source: 'experiences',
        guestName: 'Maharani Devika',
        contact: 'devika@example.com',
        interest: 'Sunset Boat Cruise',
        preferredDate: '2026-12-02',
        notes: 'Champagne toast for anniversary',
      });
    assert.equal(enqRes.status, 201);

    const cancelBooking = await request(app)
      .delete(`/api/bookings/${createdBookingId}`)
      .set('Authorization', `Bearer ${userToken}`);
    assert.equal(cancelBooking.status, 200);
  });
});
