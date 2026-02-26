const request = require('supertest');
const app = require('../app');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Mock mysql pool
jest.mock('../config/mysql', () => ({
    query: jest.fn()
}));

jest.mock('bcrypt');
jest.mock('jsonwebtoken');

const pool = require('../config/mysql');

describe('Auth Controller - Register', () => {
    it('should register user successfully', async () => {
        bcrypt.hash.mockResolvedValue('hashedPassword');

        // mysql insert mock
        pool.query.mockResolvedValue([{ insertId: 1 }]);

        const res = await request(app)
            .post('/api/auth/register')
            .send({ username: 'newuser', password: '123456' });

        expect(res.statusCode).toBe(201);
        expect(res.body.message).toBe('User registered successfully');

        expect(bcrypt.hash).toHaveBeenCalledWith('123456', 10);
        expect(pool.query).toHaveBeenCalled();
    });

    it('should return 400 if username or password missing', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send({ username: '' });

        expect(res.statusCode).toBe(400);
    });

    it('should return 500 if DB insert fails', async () => {
        bcrypt.hash.mockResolvedValue('hashedPassword');

        pool.query.mockRejectedValue(new Error('DB failure'));

        const res = await request(app)
            .post('/api/auth/register')
            .send({ username: 'testuser', password: '123456' });

        expect(res.statusCode).toBe(500);
        expect(res.body.message).toBe('DB failure');
    });
});

describe('Auth Controller - Login', () => {

    it('should login user successfully', async () => {
        const mockUser = {
            id: 1,
            username: 'testuser',
            password: 'hashedPassword'
        };

        pool.query.mockResolvedValue([[mockUser]]);
        bcrypt.compare.mockResolvedValue(true);
        jwt.sign.mockReturnValue('mockToken');

        const res = await request(app)
            .post('/api/auth/login')
            .send({ username: 'testuser', password: '123456' });

        expect(res.statusCode).toBe(200);
        expect(res.body.token).toBe('mockToken');
    });

    it('should return 401 for invalid credentials', async () => {
        pool.query.mockResolvedValue([[]]);

        const res = await request(app)
            .post('/api/auth/login')
            .send({ username: 'wronguser', password: '123456' });

        expect(res.statusCode).toBe(401);
    });
});