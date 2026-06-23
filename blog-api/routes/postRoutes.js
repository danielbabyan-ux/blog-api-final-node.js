const express = require("express");

const router = express.Router();

const {
  createPost,
  getPosts,
  getPost,
  updatePost,
  deletePost,
  searchPosts,
} = require("../controllers/postController");

router.get("/search", searchPosts);

router.post("/", createPost);
router.get("/", getPosts);
router.get("/:id", getPost);
router.put("/:id", updatePost);
router.delete("/:id", deletePost);

module.exports = router;