//mongoose-connection.js
const mongoose = require('mongoose');
const config = require('config');

const dbgr = require("debug")("development:mongoose");

// E-commerce-store

mongoose
  .connect(`${config.get("MONGODB_URI")}`)
  .then(function() {
    dbgr("Connected to MongoDB successfully!")
  })
  .catch(function(err) {
    dbgr("Could not connect to MongoDB", err)
  });

module.exports = mongoose.connection;