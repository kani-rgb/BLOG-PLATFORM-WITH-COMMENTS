import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getMyBlogs, deletePost } from '../services/postService';
import BlogCard from '../components/BlogCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ConfirmModal from '../components/ConfirmModal';

const MyBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const data = await getMyBlogs();
      setBlogs(data);
    } catch {
      toast.error('Failed to load your blogs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleEdit = (id) => {
    navigate(`/edit-blog/${id}`);
  };

  const handleDeleteClick = (id) => {
    setDeleteId(id);
  };

  const handleDeleteConfirm = async () => {
    setDeleting(true);
    try {
      await deletePost(deleteId);
      setBlogs(blogs.filter((b) => b._id !== deleteId));
      toast.success('Blog deleted successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete blog');
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Blogs</h1>
          <p className="text-gray-500 mt-1">Manage your published blog posts</p>
        </div>
        <Link to="/create-blog" className="btn-primary">
          + Create New Blog
        </Link>
      </div>

      {loading ? (
        <div className="py-20">
          <LoadingSpinner size="lg" className="mx-auto" />
        </div>
      ) : blogs.length === 0 ? (
        <EmptyState
          icon="📝"
          title="No blogs yet"
          description="You haven't created any blog posts. Start sharing your stories with the world!"
          action={
            <Link to="/create-blog" className="btn-primary">
              Create Your First Blog
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <BlogCard
              key={blog._id}
              post={blog}
              showActions
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
            />
          ))}
        </div>
      )}

      <ConfirmModal
        isOpen={!!deleteId}
        title="Delete Blog"
        message="Are you sure you want to delete this blog? All comments will also be removed. This action cannot be undone."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
        loading={deleting}
      />
    </div>
  );
};

export default MyBlogs;
