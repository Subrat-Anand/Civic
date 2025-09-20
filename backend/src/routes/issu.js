const express = require('express');
const issuRouter = express.Router();
const upload = require('../config/upload'); // yahi file
const { createIssue } = require('../cloudinary/Upload');
const { Protect } = require('../middleware/Protect');
const { getMyIssues } = require('../controller/getMyIssu');

issuRouter.post('/issues', Protect, upload.single('photo'), createIssue);
issuRouter.get('/myissues', Protect, getMyIssues);

module.exports = issuRouter;
