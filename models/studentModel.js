const Mongoose = require('mongoose');


// ---------------- Student Schema ----------------
const StudentSchema = new Mongoose.Schema({
    name: String,
    email: String,
    userId: String, // student belongs to this user
});

module.exports = Mongoose.model("Student", StudentSchema);
