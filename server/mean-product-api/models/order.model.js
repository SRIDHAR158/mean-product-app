const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
    {
        orderId: {
            type: String,
            unique: true,
        },
        userId: {
            type: Number, // MySQL User ID (INT PK)
            required: true,
        },
        productIds: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
                required: true,
            },
        ],
        totalAmount: {
            type: Number,
            required: true,
            min: 0,
        },
    },
    { timestamps: true }
);

// ✅ FIXED middleware
orderSchema.pre('save', async function () {
    if (!this.orderId) {
        this.orderId = 'ORD-' + Date.now();
    }
});

module.exports = mongoose.model('Order', orderSchema); 