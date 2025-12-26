const express = require("express");
const router = express.Router();
const {
  createJob,
  listJobs,
  acceptJob,
} = require("../controllers/job");

router.post("/", createJob);       
router.get("/", listJobs);         
router.post("/:id/accept", acceptJob);

module.exports = router;
