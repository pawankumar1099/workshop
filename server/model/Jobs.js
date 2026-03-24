const { Schema, model } = require("mongoose");

const jobSchema = new Schema({
    title: String,
    company: String,
    location: String,
    salary: Number,
    isFavourite: {
        type: Boolean,
        default: false
    }
});

const JobModel = model("Jobs", jobSchema);

module.exports = JobModel;