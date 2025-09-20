const Issue = require("../model/issu.shema");

// Get all issues created by logged-in citizen
const getMyIssues = async (req, res) => {
  try {
    const userId = req.user.id
    const issues = await Issue.find({ createdBy: userId }).sort({ createdAt: -1 });

    res.status(200).json({
      message: "Your issues fetched successfully",
      count: issues.length,
      issues,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getMyIssues };
