 //owners-model.js
 const mongoose = require('mongoose');


 const ownerSchema = mongoose.Schema({
    fullname: {
        type: String,
        minLen: 3,
    },
    email: String,
    password: String,
    products: [],
    picture: String,
    gstin: String
});

module.exports = mongoose.model("owner", ownerSchema )