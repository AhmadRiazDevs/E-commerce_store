const mongoose = require('mongoose');

const productSchema = mongoose.Schema(
    {
        image: Buffer,
        name: String,
        description: String,
        category: String,
        price: {
            type: Number,
            default: 0,
        },
        discount: {
            type: Number,
            default: 0,
        },
        stock: {
            type: Number,
            default: 0,
        },
        bgcolor: String,
        panelcolor: String,
        textcolor: String,
        size: [String],
    },
    { timestamps: true }
);

module.exports = mongoose.model("product", productSchema);