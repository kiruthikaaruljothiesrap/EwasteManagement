import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { CommunityPost } from '../models/CommunityPost';
import { Comment } from '../models/Comment';

export const getPosts = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const posts = await CommunityPost.find({ status: 'PUBLISHED' }).sort({ createdAt: -1 });
    res.json({ success: true, data: posts });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const createPost = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { content, images } = req.body;

    const post = new CommunityPost({
      userId: req.user._id,
      userName: req.user.name,
      userRole: req.user.role,
      userAvatar: req.user.avatar,
      content,
      images: images || [],
      isVerifiedVendor: req.user.role === 'VENDOR',
    });

    await post.save();
    res.status(201).json({ success: true, data: post });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const toggleLike = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const post = await CommunityPost.findById(id);
    if (!post) return res.status(404).json({ success: false, message: 'Post not found' });

    const userIdStr = req.user._id.toString();
    const index = post.likesUserIds.findIndex((uid) => uid.toString() === userIdStr);

    if (index === -1) {
      post.likesUserIds.push(req.user._id);
      post.likesCount += 1;
    } else {
      post.likesUserIds.splice(index, 1);
      post.likesCount = Math.max(0, post.likesCount - 1);
    }

    await post.save();
    res.json({ success: true, data: post });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getComments = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const comments = await Comment.find({ postId: req.params.postId }).sort({ createdAt: 1 });
    res.json({ success: true, data: comments });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const addComment = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { postId } = req.params;
    const { content } = req.body;

    const post = await CommunityPost.findById(postId);
    if (!post) return res.status(404).json({ success: false, message: 'Post not found' });

    const comment = new Comment({
      postId: post._id,
      userId: req.user._id,
      userName: req.user.name,
      userAvatar: req.user.avatar,
      content,
    });

    await comment.save();

    post.commentsCount += 1;
    await post.save();

    res.status(201).json({ success: true, data: comment });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};
