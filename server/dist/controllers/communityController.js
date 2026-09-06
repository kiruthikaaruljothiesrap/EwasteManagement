"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addComment = exports.getComments = exports.toggleLike = exports.createPost = exports.getPosts = void 0;
const CommunityPost_1 = require("../models/CommunityPost");
const Comment_1 = require("../models/Comment");
const getPosts = async (req, res) => {
    try {
        const posts = await CommunityPost_1.CommunityPost.find({ status: 'PUBLISHED' }).sort({ createdAt: -1 });
        res.json({ success: true, data: posts });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.getPosts = getPosts;
const createPost = async (req, res) => {
    try {
        const { content, images } = req.body;
        const post = new CommunityPost_1.CommunityPost({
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
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.createPost = createPost;
const toggleLike = async (req, res) => {
    try {
        const { id } = req.params;
        const post = await CommunityPost_1.CommunityPost.findById(id);
        if (!post)
            return res.status(404).json({ success: false, message: 'Post not found' });
        const userIdStr = req.user._id.toString();
        const index = post.likesUserIds.findIndex((uid) => uid.toString() === userIdStr);
        if (index === -1) {
            post.likesUserIds.push(req.user._id);
            post.likesCount += 1;
        }
        else {
            post.likesUserIds.splice(index, 1);
            post.likesCount = Math.max(0, post.likesCount - 1);
        }
        await post.save();
        res.json({ success: true, data: post });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.toggleLike = toggleLike;
const getComments = async (req, res) => {
    try {
        const comments = await Comment_1.Comment.find({ postId: req.params.postId }).sort({ createdAt: 1 });
        res.json({ success: true, data: comments });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.getComments = getComments;
const addComment = async (req, res) => {
    try {
        const { postId } = req.params;
        const { content } = req.body;
        const post = await CommunityPost_1.CommunityPost.findById(postId);
        if (!post)
            return res.status(404).json({ success: false, message: 'Post not found' });
        const comment = new Comment_1.Comment({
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
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.addComment = addComment;
