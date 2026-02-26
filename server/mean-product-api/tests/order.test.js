const request = require('supertest');
const app = require('../app');
const Order = require('../models/order.model');

jest.mock('../models/order.model');

describe('Order Controller - Update Order', () => {
    it('should update order successfully', async () => {
        const mockOrder = {
            _id: '123',
            userId: 'u1',
            productIds: ['p1'],
            totalAmount: 100
        };

        Order.findByIdAndUpdate.mockResolvedValue(mockOrder);

        const res = await request(app)
            .put('/api/orders/123')
            .send({
                userId: 'u1',
                productIds: ['p1'],
                totalAmount: 200
            });

        expect(res.statusCode).toBe(200);
        expect(res.body.message).toBe('Order updated successfully');
    });

    it('should return 404 if order not found', async () => {
        Order.findByIdAndUpdate.mockResolvedValue(null);

        const res = await request(app)
            .put('/api/orders/999')
            .send({
                userId: 'u1',
                productIds: ['p1'],
                totalAmount: 200
            });

        expect(res.statusCode).toBe(404);
    });
});