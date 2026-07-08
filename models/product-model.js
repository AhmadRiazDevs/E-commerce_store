
 const mongoose = reqiure('mongoose');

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