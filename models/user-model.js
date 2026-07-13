const mongoose = require('mongoose');

const cartItemSchema = mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product",
        required: true,
    },
    quantity: {
        type: Number,
        default: 1,
        min: 1,
    },
    addedAt: {
        type: Date,
        default: Date.now,
    },
});

const userSchema = mongoose.Schema(
    {
        fullname: String,
        email: String,
        password: String,
        cart: [cartItemSchema],
        isAdmin: {
            type: Boolean,
            default: false,
        },
        discountProgress: {
            type: Number,
            default: 0,
        },
        rewardAvailable: {
            type: Boolean,
            default: false,
        },
        rewardRedeemedAt: Date,
        order: [],
        contact: Number,
        picture: String,
    },
    { timestamps: true }
);

module.exports = mongoose.model("user", userSchema);