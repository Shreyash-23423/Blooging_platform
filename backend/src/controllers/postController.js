const Post = require('../models/Post');

exports.createPost = async (req, res) => {
  try {
    const post = new Post({ title: req.body.title, body: req.body.body, author: req.user.id });
    await post.save();
    res.json(post);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.getPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const q = req.query.q ? { $or: [ { title: new RegExp(req.query.q, 'i') }, { body: new RegExp(req.query.q, 'i') } ] } : {};
    const skip = (page - 1) * limit;
    const total = await Post.countDocuments(q);
    const posts = await Post.find(q).sort({ createdAt: -1 }).skip(skip).limit(limit).populate('author', 'username');
    res.json({ posts, page, totalPages: Math.ceil(total / limit), total });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'username');
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    if (post.author.toString() !== req.user.id) return res.status(403).json({ message: 'Unauthorized' });
    post.title = req.body.title ?? post.title;
    post.body = req.body.body ?? post.body;
    await post.save();
    res.json(post);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    if (post.author.toString() !== req.user.id) return res.status(403).json({ message: 'Unauthorized' });
    await post.remove();
    res.json({ message: 'Post removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
