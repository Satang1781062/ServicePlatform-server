const { Job } = require("../models/Job");

// ลูกค้าโพสงาน
exports.createJob = async (req, res) => {
  try {
    const job = await Job.create({
      ...req.body,
      userId: req.user.id,
    });
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ช่างดูงานทั้งหมด
exports.listJobs = async (req, res) => {
  const jobs = await Job.findAll({ where: { status: "open" } });
  res.json(jobs);
};

// ช่างรับงาน
exports.acceptJob = async (req, res) => {
  const job = await Job.findByPk(req.params.id);
  if (!job) return res.status(404).json({ message: "Job not found" });

  job.technicianId = req.user.id;
  job.status = "assigned";
  await job.save();

  res.json({ message: "Job accepted", job });
};
