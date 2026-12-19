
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



const getApplications = async (req, res) => {
    try {
      const { search, status } = req.query;
  
      const filter = {};
  
      // Search by company or role
      if (search) {
        filter.$or = [
          { company: { $regex: search, $options: "i" } },
          { role: { $regex: search, $options: "i" } },
        ];
      }
  
      // Filter by application status
      if (status) {
        const allowedStatuses = [
          "Applied",
          "Interview",
          "Offered",
          "Rejected",
        ];
  
        if (!allowedStatuses.includes(status)) {
          return res.status(400).json({
            success: false,
            message: "Invalid application status",
          });
        }
  
        filter.status = status;
      }
  
      const applications = await Application.find(filter).sort({
        createdAt: -1,
      });
  
      res.status(200).json({
        success: true,
        count: applications.length,
        data: applications,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };
  

const getApplicationById = async (req, res) => {
    try {
      const application = await Application.findById(req.params.id);
  
      if (!application) {
        return res.status(404).json({
          success: false,
          message: "Application not found",
        });
      }
  
      res.status(200).json({
        success: true,
        data: application,
      });
  
    } catch (error) {
      if (error.name === "CastError") {
        return res.status(400).json({
          success: false,
          message: "Invalid application ID",
        });
      }
  
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };
  
const updateApplication = async (req, res) => {
    try {
      const application = await Application.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );
  
      if (!application) {
        return res.status(404).json({
          success: false,
          message: "Application not found",
        });
      }
  
      res.status(200).json({
        success: true,
        message: "Application updated successfully",
        data: application,
      });
  
    } catch (error) {
      if (error.name === "CastError") {
        return res.status(400).json({
          success: false,
          message: "Invalid application ID",
        });
      }
  
      if (error.name === "ValidationError") {
        return res.status(400).json({
          success: false,
          message: error.message,
        });
      }
  
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };
  

const deleteApplication = async (req, res) => {
    try {
        const application = await Application.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument: "after", runValidators: true }
          );
      if (!application) {
        return res.status(404).json({
          success: false,
          message: "Application not found",
        });
      }
  
      res.status(200).json({
        success: true,
        message: "Application deleted successfully",
      });
  
    } catch (error) {
      if (error.name === "CastError") {
        return res.status(400).json({
          success: false,
          message: "Invalid application ID",
        });
      }
  
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };
  
  const getDashboardStats = async (req, res) => {
    try {
      const stats = await Application.aggregate([
        {
          $group: {
            _id: "$status",
            count: { $sum: 1 },
          },
        },
      ]);
  
      const result = {
        total: 0,
        Applied: 0,
        Interview: 0,
        Offered: 0,
        Rejected: 0,
      };
  
      stats.forEach((item) => {
        result[item._id] = item.count;
        result.total += item.count;
      });
  
      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };

module.exports = { createApplication,getApplications,getApplicationById,updateApplication,deleteApplication,getDashboardStats };
