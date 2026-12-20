 
const mongoose = require("mongoose");
const Application = require("../models/Application");

const allowedFields = [
  "company",
  "role",
  "location",
  "jobType",
  "status",
  "appliedDate",
  "jobLink",
  "notes",
];

const handleError = (res, error) => {
  console.error(error);

  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: "Internal server error.",
  });
};

// CREATE APPLICATION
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

    if (
      typeof company !== "string" ||
      !company.trim() ||
      typeof role !== "string" ||
      !role.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Company name and job role are required.",
      });
    }

    const application = await Application.create({
      userId: req.user.userId,
      company,
      role,
      location,
      jobType,
      status,
      appliedDate,
      jobLink,
      notes,
    });

    return res.status(201).json({
      success: true,
      message: "Application created successfully.",
      data: application,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// GET ALL APPLICATIONS
const getApplications = async (req, res) => {
  try {
    const { search, status } = req.query;

    const filter = {
      userId: req.user.userId,
    };

    if (search?.trim()) {
      filter.$or = [
        { company: { $regex: search.trim(), $options: "i" } },
        { role: { $regex: search.trim(), $options: "i" } },
      ];
    }

    if (status) {
      const validStatuses = [
        "Applied",
        "Interview",
        "Offered",
        "Rejected",
      ];

      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid application status.",
        });
      }

      filter.status = status;
    }

    const applications = await Application.find(filter).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// GET APPLICATION BY ID
const getApplicationById = async (req, res) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      userId: req.user.userId,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: application,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// UPDATE APPLICATION
const updateApplication = async (req, res) => {
  try {
    const updateData = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updateData[field] = req.body[field];
      }
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid application fields provided.",
      });
    }

    if (
      updateData.company !== undefined &&
      (typeof updateData.company !== "string" ||
        !updateData.company.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Company name cannot be empty.",
      });
    }

    if (
      updateData.role !== undefined &&
      (typeof updateData.role !== "string" ||
        !updateData.role.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Job role cannot be empty.",
      });
    }

    if (updateData.company !== undefined) {
      updateData.company = updateData.company.trim();
    }

    if (updateData.role !== undefined) {
      updateData.role = updateData.role.trim();
    }

    const application = await Application.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.userId,
      },
      updateData,
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Application updated successfully.",
      data: application,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// DELETE APPLICATION
const deleteApplication = async (req, res) => {
  try {
    const application = await Application.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.userId,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Application deleted successfully.",
    });
  } catch (error) {
    return handleError(res, error);
  }
};

// DASHBOARD STATISTICS
const getDashboardStats = async (req, res) => {
  try {
    const result = await Application.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(req.user.userId),
        },
      },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const stats = {
      total: 0,
      Applied: 0,
      Interview: 0,
      Offered: 0,
      Rejected: 0,
    };

    result.forEach((item) => {
      stats[item._id] = item.count;
      stats.total += item.count;
    });

    return res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

module.exports = {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
  getDashboardStats,
};
