const express = require('express');
const JobModel = require('../model/Jobs');
const router = express.Router();




router.post("/", async (req, res) => {
    try {
        const job = new JobModel(req.body);
        const data = await job.save();
        res.send(data);
    } catch (err) {
        res.status(400).send({ error: err.message });
    }
});



router.get("/", async (req, res) => {
    try {
        const data = await JobModel.find();
        res.send(data);
    } catch (err) {
        res.send({ error: err.message });
    }
});



router.put("/:id", async (req, res) => {
    try {
        const data = await JobModel.findByIdAndUpdate(req.params.id, req.body);
        res.send(data);
    } catch (err) {
        res.status(400).send({ error: err.message });
    }
});


router.delete("/:id", async (req, res) => {
    try {
        const data = await JobModel.findByIdAndDelete(req.params.id);
        if (!data) return res.status(404).send({ error: "Job not found" });
        res.send({ message: "Job deleted", job: data });
    } catch (err) {
        res.status(400).send({ error: err.message });
    }
});

module.exports = router;


