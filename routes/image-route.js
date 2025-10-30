
const express = require('express');
const authMiddleware = require('../middlewares/auth-middleware');
const adminMiddleware = require('../middlewares/admin-middleware');
// const uploadMiddleware = require('../middlewares/upload-middleware');
const upload = require('../middlewares/upload-middleware');
const {uploadImageController, fetchImagesController} = require('../controller/image-controller');

const router = express.Router();

// upload a image
router.post(
    '/upload',
    authMiddleware, // check user is authenticated
    adminMiddleware, // ckeck user is admin then proccess
    upload.single('image'),// after checking user is admin now upload  a single image
    uploadImageController// upload that image
);

// get all the images, after user authentication
router.get('/get', authMiddleware ,fetchImagesController);

module.exports = router
