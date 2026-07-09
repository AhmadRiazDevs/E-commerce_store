const mongoose = require('mongoose');
// E-commerce-store
//  mongoose
// .connect("mongodb://127.0.0.1:27017/E-commerce-store")
// .then(function(){
//     console.log("connected");
// })
// .catch(function(err){
//     console.log(err);
    
// });
mongoose.connect("mongodb://127.0.0.1:27017/E-commerce-store")
  .then(() => console.log('Connected to MongoDB successfully!'))
  .catch(err => console.error('Could not connect to MongoDB', err));

module.exports = mongoose.connection;