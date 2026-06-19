import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getPostById, updatePost } from '../services/postService';
import BlogForm from '../components/BlogForm';
import LoadingSpinner from '../components/LoadingSpinner';

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ title: '', content: '', category: '' });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const post = await getPostById(id);
        setFormData({
          title: post.title,
          content: post.content,
          category: post.category,
        });
      } catch {
        toast.error('Post not found or unauthorized');
        navigate('/my-blogs');
      } finally {
        setFetching(false);
      }
    };
    fetchPost();
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const post = await updatePost(id, formData);
      toast.success('Blog updated successfully!');
      navigate(`/blog/${post._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update blog');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Edit Blog</h1>
      <p className="text-gray-500 mb-8">Update your blog post</p>

      <div className="card">
        <BlogForm
          formData={formData}
          onChange={setFormData}
          onSubmit={handleSubmit}
          loading={loading}
          submitLabel="Update Blog"
          isEdit
        />
      </div>
    </div>
  );
};

export default EditBlog;
