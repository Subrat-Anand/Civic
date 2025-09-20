const express = require('express');
const adminRoute = express.Router();
const { getAllIssues } = require('../admin/getAll');
const { Protect, AdminOnly } = require('../middleware/Protect');   
const {updateIssueStatus} = require('../admin/UpdateStatus');

adminRoute.get('/admin/issues', Protect, AdminOnly, getAllIssues);
adminRoute.put('/admin/issues/:id/status', Protect, AdminOnly, updateIssueStatus);

module.exports = adminRoute;