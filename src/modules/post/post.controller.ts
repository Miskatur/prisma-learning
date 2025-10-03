import { Request, Response } from "express";
import { PostService } from "./post.service";

const insertIntoDB = async (req: Request, res: Response) => {
  try {
    const result = await PostService.insertIntoDB(req.body);
    res.send({
      success: true,
      message: "Post created successfully",
      data: result,
    });
  } catch (error) {
    res.send(error);
  }
};
const getPosts = async (req: Request, res: Response) => {
  const options = req.query;
  try {
    const result = await PostService.getPosts(options);
    res.send({
      success: true,
      message: "Posts retrieved successfully",
      total: result.total,
      page: result.page,
      data: result.result,
    });
  } catch (error) {
    res.send(error);
  }
};
const getPostById = async (req: Request, res: Response) => {
  try {
    const result = await PostService.getPostById(Number(req.params.id));
    res.send({
      success: true,
      message: "Post retrieved successfully",
      data: result,
    });
  } catch (error) {
    res.send(error);
  }
};

const updatePost = async (req: Request, res: Response) => {
  try {
    const result = await PostService.updatePost(
      Number(req.params.id),
      req.body
    );
    res.send({
      success: true,
      message: "Post updated successfully",
      data: result,
    });
  } catch (error) {
    res.send(error);
  }
};
const deletePost = async (req: Request, res: Response) => {
  try {
    const result = await PostService.deletePost(Number(req.params.id));
    res.send({
      success: true,
      message: "Post deleted successfully",
      data: result,
    });
  } catch (error) {
    res.send(error);
  }
};

export const PostController = {
  insertIntoDB,
  getPosts,
  getPostById,
  updatePost,
  deletePost
};
