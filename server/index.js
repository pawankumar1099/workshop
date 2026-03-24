require('dotenv').config();
const express = require('express');
const connectDB  = require('./config/db.js');
const jobsRouter = require('./Routes/jobs.route.js');

const app = express();

app.use(express.json());

connectDB();


app.use('/api/jobs', jobsRouter);

app.listen(5000, () => {
    console.log("Server Started");
});