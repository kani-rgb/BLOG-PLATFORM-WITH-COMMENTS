import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getPostById, deletePost } from '../services/postService';
import { getCommentsByPost, createComment, deleteComment } from '../services/commentService';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import ConfirmModal from '../components/ConfirmModal';
import EmptyState from '../components/EmptyState';
import { formatDate, formatRelativeDate } from '../utils/formatDate';

const BlogDetails = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);
  const [deleteModal, setDeleteModal] = useState({ open: false, type: null, id: null });
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [postData, commentsData] = await Promise.all([
          getPostById(id),
          getCommentsByPost(id),
        ]);
        setPost(postData);
        setComments(commentsData);
      } catch {
        toast.error('Post not found');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, navigate]);

  const isAuthor = user && post && post.author?._id === user._id;

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    setSubmittingComment(true);
    try {
      const newComment = await createComment(id, commentText.trim());
      setComments([newComment, ...comments]);
      setCommentText('');
      toast.success('Comment added!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add comment');
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      if (deleteModal.type === 'post') {
        await deletePost(id);
        toast.success('Post deleted successfully');
        navigate('/my-blogs');
      } else if (deleteModal.type === 'comment') {
        await deleteComment(deleteModal.id);
        setComments(comments.filter((c) => c._id !== deleteModal.id));
        toast.success('Comment deleted');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Delete failed');
    } finally {
      setDeleting(false);
      setDeleteModal({ open: false, type: null, id: null });
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!post) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/" className="text-sm text-primary-600 hover:text-primary-800 mb-6 inline-block">
        ← Back to Home
      </Link>

      <article className="card mb-8">
        <div className="flex items-center gap-2 mb-4">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
            {post.category}
          </span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>

        <div className="flex items-center gap-4 text-sm text-gray-500 mb-8 pb-6 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center font-semibold text-primary-700">
              {post.author?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-medium text-gray-900">{post.author?.name}</p>
              <p>{formatDate(post.createdAt)}</p>
            </div>
          </div>
          {post.updatedAt !== post.createdAt && (
            <span className="text-xs text-gray-400">Updated {formatDate(post.updatedAt)}</span>
          )}
        </div>

        <div className="prose prose-gray max-w-none">
          {post.content.split('\n').map((paragraph, index) => (
            <p key={index} className="text-gray-700 leading-relaxed mb-4">
              {paragraph}
            </p>
          ))}
        </div>

        {isAuthor && (
          <div className="flex gap-3 mt-8 pt-6 border-t border-gray-100">
            <Link to={`/edit-blog/${post._id}`} className="btn-primary">
              Edit Post
            </Link>
            <button
              onClick={() => setDeleteModal({ open: true, type: 'post', id: post._id })}
              className="btn-danger"
            >
              Delete Post
            </button>
          </div>
        )}
      </article>

      {/* Comments Section */}
      <section className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Comments ({comments.length})
        </h2>

        {isAuthenticated ? (
          <form onSubmit={handleAddComment} className="mb-8">
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              className="input-field min-h-[100px] mb-3"
              rows={3}
            />
            <button type="submit" className="btn-primary" disabled={submittingComment || !commentText.trim()}>
              {submittingComment ? 'Posting...' : 'Post Comment'}
            </button>
          </form>
        ) : (
          <p className="text-gray-500 mb-8">
            <Link to="/login" className="text-primary-600 hover:text-primary-800 font-medium">
              Sign in
            </Link>{' '}
            to leave a comment.
          </p>
        )}

        {comments.length === 0 ? (
          <EmptyState
            icon="💬"
            title="No comments yet"
            description="Be the first to share your thoughts on this post!"
          />
        ) : (
          <ul className="space-y-4">
            {comments.map((comment) => (
              <li key={comment._id} className="flex gap-3 p-4 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center font-semibold text-primary-700 shrink-0">
                  {comment.author?.name?.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="font-medium text-gray-900">{comment.author?.name}</span>
                      <span className="text-xs text-gray-400 ml-2">{formatRelativeDate(comment.createdAt)}</span>
                    </div>
                    {user && comment.author?._id === user._id && (
                      <button
                        onClick={() => setDeleteModal({ open: true, type: 'comment', id: comment._id })}
                        className="text-xs text-red-500 hover:text-red-700"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                  <p className="text-gray-700 mt-1">{comment.text}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <ConfirmModal
        isOpen={deleteModal.open}
        title={deleteModal.type === 'post' ? 'Delete Post' : 'Delete Comment'}
        message={
          deleteModal.type === 'post'
            ? 'Are you sure you want to delete this post? This will also remove all comments. This action cannot be undone.'
            : 'Are you sure you want to delete this comment?'
        }
        onConfirm={handleDelete}
        onCancel={() => setDeleteModal({ open: false, type: null, id: null })}
        loading={deleting}
      />
    </div>
  );
};

export default BlogDetails;
