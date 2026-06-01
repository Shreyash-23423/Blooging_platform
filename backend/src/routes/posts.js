const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const postController = require('../controllers/postController');
const commentController = require('../controllers/commentController');

router.get('/', postController.getPosts);
router.post('/', auth, postController.createPost);
router.get('/:id', postController.getPostById);
router.put('/:id', auth, postController.updatePost);
router.delete('/:id', auth, postController.deletePost);

// comments nested
router.post('/:postId/comments', auth, commentController.addComment);
router.get('/:postId/comments', commentController.getComments);

module.exports = router;
