const express = require('express');
const AuthRoute = express.Router();
const {registerUser, loginUser} = require('../controller/auth');

AuthRoute.post('/register', registerUser);
AuthRoute.post('/login', loginUser);

module.exports = AuthRoute;