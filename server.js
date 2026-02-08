const express = require('express');
const Mongoose = require('mongoose');
const cors = require('cors');
const userRoutes=require('./routes/userRoutes')
const studentRoutes=require('./routes/studentRoutes')
const dotenv= require('dotenv');

const app = express();
dotenv.config();
app.use(express.json());
app.use(cors());


// ---------------- DB ----------------
const connectDB = async () => {
    await Mongoose.connect(process.env.MONGO_URI);
    console.log("Database Connected");
};


app.use('/students', studentRoutes)
app.use('/user', userRoutes)



// ---------------- START SERVER ----------------
app.listen(process.env.PORT, () => {
    connectDB();
    console.log("server is running on port 5000");
});
