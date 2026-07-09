const mongoose = reqiure('mongoose');

const productSchema = mongoose.schema({
    image: String,
    name: String,
    price: String,
    discount: {
        type: Number,
        default: 0
    },
    bgcolor: String,
    panelcolor: String,
    textcolor: String
});

module.exports = mongoose.model("product", productSchema)