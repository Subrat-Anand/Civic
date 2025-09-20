const Issue = require('../model/issu.shema');
const cloudinary = require('../config/cloudinary');

// Create Issue API
 const createIssue = async (req, res) => {
  try {
    const { description, lat, lng } = req.body;
    const file = req.file;

    if (!file) return res.status(400).json({ message: "Photo is required" });
    if (!description || !lat || !lng)
      return res.status(400).json({ message: "Description and location required" });

    // Upload file buffer to Cloudinary
    const result = await cloudinary.uploader.upload_stream(
      { folder: "civic_issues" },
      async (error, result) => {
        if (error) return res.status(500).json({ message: "Cloudinary upload failed" });

        const issue = await Issue.create({
          description,
          location: { lat: parseFloat(lat), lng: parseFloat(lng) },
          photo: result.secure_url,
          createdBy: req.user.id,
        });

        return res.status(201).json({
          message: "Issue created successfully",
          issue,
        });
      }
    );

    result.end(file.buffer); // send buffer to Cloudinary

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { createIssue };