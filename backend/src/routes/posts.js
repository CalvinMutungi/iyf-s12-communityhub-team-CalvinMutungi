const express = require("express");
const router = express.Router();
const postsController = require("../controllers/postsController");
const { validatePost } = require("../middleware/validate");

router.get("/", postsController.getAllPosts);
router.get("/:id", postsController.getPostById);
router.post("/", validatePost, postsController.createPost);
router.put("/:id", postsController.updatePost);
router.delete("/:id", postsController.deletePost);
router.patch("/:id/like", postsController.likePost);

router.get("/:id/comments", postsController.getComments);
router.post("/:id/comments", postsController.addComment);
router.delete("/:id/comments/:commentId", postsController.deleteComment);

module.exports = router;
