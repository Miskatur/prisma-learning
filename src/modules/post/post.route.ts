import express from "express";
import { PostController } from "./post.controller";
const router = express.Router();

router.get("/", PostController.getPosts);
router.get("/:id", PostController.getPostById);
router.post("/create-post", PostController.insertIntoDB);
router.patch("/:id", PostController.updatePost);
router.delete("/:id", PostController.deletePost);

export const PostRoutes = router;
