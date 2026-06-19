import express from 'express';
import {
  getPosts,
  getRecentPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  getMyBlogs,
} from '../controllers/postController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getPosts);
router.get('/recent', getRecentPosts);
router.get('/user/myblogs', protect, getMyBlogs);
router.get('/:id', getPostById);
router.post('/', protect, createPost);
router.put('/:id', protect, updatePost);
router.delete('/:id', protect, deletePost);

export default router;
