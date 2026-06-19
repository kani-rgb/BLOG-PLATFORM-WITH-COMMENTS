import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { createPost } from '../services/postService';
import BlogForm from '../components/BlogForm';

const CreateBlog = () => {
  const [formData, setFormData] = useState({ title: '', content: '', category: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const post = await createPost(formData);
      toast.success('Blog created successfully!');
      navigate(`/blog/${post._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create blog');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Create New Blog</h1>
      <p className="text-gray-500 mb-8">Share your story with the community</p>

      <div className="card">
        <BlogForm
          formData={formData}
          onChange={setFormData}
          onSubmit={handleSubmit}
          loading={loading}
          submitLabel="Publish Blog"
        />
      </div>
    </div>
  );
};

export default CreateBlog;
