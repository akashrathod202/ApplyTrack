
const Application = require("../models/Application");

// Create a new job application
const createApplication = async (req, res) => {
  try {
    const {
      company,
      role,
      location,
      jobType,
      status,
      appliedDate,
      jobLink,
      notes,
    } = req.body;

    // Check required fields
    if (!company || !role) {
      return res.status(400).json({
        success: false,
        message: "Company and role are required",
      });
    }

    // Save application in MongoDB
    const application = await Application.create({
      company,
      role,
      location,
      jobType,
      status,
      appliedDate,
      jobLink,
      notes,
    });

    res.status(201).json({
      success: true,
      message: "Application created successfully",
      data: application,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { createApplication };
