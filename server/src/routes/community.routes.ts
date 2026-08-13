import { Router } from 'express';
import { getPosts, createPost, toggleLike, getComments, addComment } from '../controllers/communityController';
import { verifyAuth } from '../middleware/auth';

const router = Router();

router.get('/posts', verifyAuth, getPosts);
router.post('/posts', verifyAuth, createPost);
router.post('/posts/:id/like', verifyAuth, toggleLike);
router.get('/posts/:postId/comments', verifyAuth, getComments);
router.post('/posts/:postId/comments', verifyAuth, addComment);

export default router;
