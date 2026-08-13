import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Users, Heart, MessageSquare, ShieldCheck, Send, Image as ImageIcon } from 'lucide-react';

export const CommunityPage: React.FC = () => {
  const { userProfile } = useAuth();
  const [posts, setPosts] = useState<any[]>([]);
  const [newPostContent, setNewPostContent] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await api.get('/community/posts');
        if (res.data.success) {
          setPosts(res.data.data);
        }
      } catch (err) {
        console.warn('Using fallback community posts:', err);
        setPosts([
          {
            _id: 'p1',
            userName: 'Aarav Sharma',
            userRole: 'USER',
            content: '🌱 Just handed over 3 old smartphones and 2 laptop batteries to GreenTech Recycling! Earned 60 points and prevented lead contamination.',
            likesCount: 18,
            commentsCount: 3,
            createdAt: new Date(),
          },
          {
            _id: 'p2',
            userName: 'GreenTech Recycling Hub',
            userRole: 'VENDOR',
            isVerifiedVendor: true,
            content: '♻️ Vendor Tip: Never dump Li-ion batteries in household dustbins! Bring them to our drop box.',
            likesCount: 34,
            commentsCount: 7,
            createdAt: new Date(),
          },
        ]);
      }
    };
    fetchPosts();
  }, []);

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    try {
      const res = await api.post('/community/posts', { content: newPostContent });
      if (res.data.success) {
        setPosts([res.data.data, ...posts]);
        setNewPostContent('');
      }
    } catch (err) {
      setPosts([
        {
          _id: Date.now().toString(),
          userName: userProfile?.name || 'Aarav Sharma',
          userRole: userProfile?.role || 'USER',
          content: newPostContent,
          likesCount: 1,
          commentsCount: 0,
          createdAt: new Date(),
        },
        ...posts,
      ]);
      setNewPostContent('');
    }
  };

  const handleLike = async (postId: string) => {
    try {
      await api.post(`/community/posts/${postId}/like`);
    } catch (e) {}
    setPosts(
      posts.map((p) => (p._id === postId ? { ...p, likesCount: p.likesCount + 1 } : p))
    );
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-12">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-eco-500/20 text-eco-400 mx-auto flex items-center justify-center">
          <Users className="w-7 h-7" />
        </div>
        <h1 className="text-3xl font-extrabold font-display text-white">Eco Community Portal</h1>
        <p className="text-slate-400 text-xs sm:text-sm">
          Share e-waste tips, repair stories, and responsible recycling experiences.
        </p>
      </div>

      {/* Post Creation Box */}
      <form onSubmit={handleCreatePost} className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <textarea
          rows={3}
          value={newPostContent}
          onChange={(e) => setNewPostContent(e.target.value)}
          placeholder="Share your e-waste repair, donation, or recycling tip..."
          className="w-full px-4 py-3 rounded-2xl glass-input text-xs"
        />

        <div className="flex justify-between items-center">
          <button
            type="button"
            className="px-3 py-1.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white text-xs flex items-center gap-1.5"
          >
            <ImageIcon className="w-4 h-4 text-eco-400" /> Add Photo
          </button>

          <button
            type="submit"
            className="px-5 py-2 rounded-xl gradient-bg text-slate-950 font-bold text-xs hover:scale-105 transition-all flex items-center gap-1.5"
          >
            <Send className="w-4 h-4" /> Share Post
          </button>
        </div>
      </form>

      {/* Posts List */}
      <div className="space-y-6">
        {posts.map((post) => (
          <div key={post._id} className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-800 font-bold text-xs flex items-center justify-center text-eco-400">
                  {post.userName?.[0] || 'U'}
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                    {post.userName}
                    {post.isVerifiedVendor && <ShieldCheck className="w-4 h-4 text-amber-400" title="Verified Recycler" />}
                  </h4>
                  <span className="text-[10px] text-slate-500">{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">{post.content}</p>

            <div className="flex items-center gap-4 pt-3 border-t border-slate-800 text-xs text-slate-400">
              <button
                onClick={() => handleLike(post._id)}
                className="flex items-center gap-1.5 hover:text-red-400 transition-colors"
              >
                <Heart className="w-4 h-4 text-red-400 fill-red-400/20" /> {post.likesCount} Likes
              </button>
              <button className="flex items-center gap-1.5 hover:text-eco-400 transition-colors">
                <MessageSquare className="w-4 h-4 text-eco-400" /> {post.commentsCount} Comments
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
