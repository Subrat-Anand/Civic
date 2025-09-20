const mongoose = require("mongoose");

const IssueSchema = new mongoose.Schema({
    description: { type: String, required: true },
    location: {
        lat: { type: Number, required: true },
        lng: { type: Number, required: true }
    },
    photo: { type: String, required: true },
    status: { type: String, enum: ["Open", "In Progress", "Resolved"], default: "Open" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

// ✅ Sahi export
module.exports = mongoose.model("Issue", IssueSchema);
