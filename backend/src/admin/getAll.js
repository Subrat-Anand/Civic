const Issue = require("../model/issu.shema");

// Get all issues (admin only)
const getAllIssues = async (req, res) => {
  try {
    const issues = await Issue.find().sort({ createdAt: -1 });
    res.status(200).json({
      message: "All issues fetched successfully",
      count: issues.length,
      issues,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getAllIssues };
