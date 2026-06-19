import Post from '../models/Post.js';
import Comment from '../models/Comment.js';
import asyncHandler from '../middleware/asyncHandler.js';

/**
 * @desc    Get all posts with search, filter, sort, pagination
 * @route   GET /api/posts
 * @access  Public
 */
export const getPosts = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 6;
  const skip = (page - 1) * limit;

  const { search, category, sort } = req.query;

  const filter = {};

  if (search) {
    filter.title = { $regex: search, $options: 'i' };
  }

  if (category && category !== 'All') {
    filter.category = category;
  }

  let sortOption = { createdAt: -1 };
  if (sort === 'oldest') {
    sortOption = { createdAt: 1 };
  } else if (sort === 'title') {
    sortOption = { title: 1 };
  }

  const total = await Post.countDocuments(filter);
  const posts = await Post.find(filter)
    .populate('author', 'name email')
    .sort(sortOption)
    .skip(skip)
    .limit(limit);

  res.json({
    posts,
    page,
    pages: Math.ceil(total / limit),
    total,
  });
});

/**
 * @desc    Get recent posts
 * @route   GET /api/posts/recent
 * @access  Public
 */
export const getRecentPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find()
    .populate('author', 'name')
    .sort({ createdAt: -1 })
    .limit(5);

  res.json(posts);
});

/**
 * @desc    Get single post by ID
 * @route   GET /api/posts/:id
 * @access  Public
 */
export const getPostById = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id).populate('author', 'name email');

  if (!post) {
    res.status(404);
    throw new Error('Post not found');
  }

  res.json(post);
});

/**
 * @desc    Create a new post
 * @route   POST /api/posts
 * @access  Private
 */
export const createPost = asyncHandler(async (req, res) => {
  const { title, content, category } = req.body;

  if (!title || !content || !category) {
    res.status(400);
    throw new Error('Please provide title, content, and category');
  }

  const post = await Post.create({
    title,
    content,
    category,
    author: req.user._id,
  });

  const populatedPost = await Post.findById(post._id).populate('author', 'name email');

  res.status(201).json(populatedPost);
});

/**
 * @desc    Update a post
 * @route   PUT /api/posts/:id
 * @access  Private (author only)
 */
export const updatePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    res.status(404);
    throw new Error('Post not found');
  }

  if (post.author.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to edit this post');
  }

  const { title, content, category } = req.body;

  post.title = title || post.title;
  post.content = content || post.content;
  post.category = category || post.category;

  const updatedPost = await post.save();
  const populatedPost = await Post.findById(updatedPost._id).populate('author', 'name email');

  res.json(populatedPost);
});

/**
 * @desc    Delete a post
 * @route   DELETE /api/posts/:id
 * @access  Private (author only)
 */
export const deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    res.status(404);
    throw new Error('Post not found');
  }

  if (post.author.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to delete this post');
  }

  await Comment.deleteMany({ post: post._id });
  await post.deleteOne();

  res.json({ message: 'Post removed successfully' });
});

/**
 * @desc    Get logged-in user's posts
 * @route   GET /api/posts/user/myblogs
 * @access  Private
 */
export const getMyBlogs = asyncHandler(async (req, res) => {
  const posts = await Post.find({ author: req.user._id })
    .populate('author', 'name email')
    .sort({ createdAt: -1 });

  res.json(posts);
});
