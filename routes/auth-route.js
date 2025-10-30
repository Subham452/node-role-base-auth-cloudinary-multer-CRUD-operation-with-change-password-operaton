
const express = require('express');
const { registerUser, loginUser, changePassword } = require("../controller/auth-controller");
const { deleteImageById } = require('../controller/image-controller');
const authMiddlewear = require('../middlewares/auth-middleware');
const adminMiddleware = require('../middlewares/admin-middleware');
const route = express.Router();

route.post("/register", registerUser );
route.post("/login", loginUser );
route.post('/change-password', authMiddlewear ,changePassword);
// this person have to admin to delete his own photo
route.delete('/:id', authMiddlewear, adminMiddleware ,deleteImageById);

module.exports = route;

