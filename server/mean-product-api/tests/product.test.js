const request = require('supertest');
const app = require('../app');
const Product = require('../models/product.model');

jest.mock('../models/product.model');

describe('Product Controller - Create Product', () => {
    it('should create product successfully', async () => {
        const mockProduct = {
            _id: 'p1',
            name: 'Laptop',
            price: 50000
        };

        Product.create.mockResolvedValue(mockProduct);

        const res = await request(app)
            .post('/api/products')
            .send({ name: 'Laptop', price: 50000 });

        expect(res.statusCode).toBe(201);
        expect(res.body.name).toBe('Laptop');
    });
});