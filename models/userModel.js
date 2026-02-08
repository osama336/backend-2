const Mongoose = require('mongoose');

// ---------------- User Schema ----------------
const UserSchema = new Mongoose.Schema({
    email: String,
    password: String,
});

module.exports = Mongoose.model("User", UserSchema);