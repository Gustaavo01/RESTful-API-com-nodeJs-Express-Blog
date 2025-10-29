const express = require('express');
const { createPost, getPosts } = require('../controllers/postController');
const verifyToken = require('../middlewares/authMiddleware');

const router = express.Router(); 

router.get("/", getPosts);
router.post("/", verifyToken, createPost);

module.exports = router;
