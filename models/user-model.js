
 const mongoose = reqiure('mongoose');

 mongoose.connect("mongodb://127.0.0.1:27017/E-commerce-store")

 const userSchema = mongoose.schema({
    fullname: String,
    email: String,
    password: String,
    cart: [],
    isAdmin: Boolean,
    order: [],
    contact: Number,
    picture: String
})

module.exports = mongoose.model("user", userSchema)