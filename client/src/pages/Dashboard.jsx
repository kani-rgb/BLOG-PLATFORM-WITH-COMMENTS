import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getProfile } from '../services/authService';
import LoadingSpinner from '../components/LoadingSpinner';
import { formatDate } from '../utils/formatDate';

const Dashboard = () => {
  const { user, refreshProfile } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getProfile();
        setProfile(data);
        await refreshProfile();
      } catch {
        setProfile(null);
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [refreshProfile]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const stats = profile?.stats || { totalBlogs: 0, totalComments: 0 };
  const recentBlogs = profile?.recentBlogs || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back, {user?.name}!</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="card bg-gradient-to-br from-primary-500 to-primary-700 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-primary-100 text-sm font-medium">Total Blogs</p>
              <p className="text-4xl font-bold mt-1">{stats.totalBlogs}</p>
            </div>
            <span className="text-4xl opacity-80">📝</span>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-green-500 to-green-700 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Total Comments</p>
              <p className="text-4xl font-bold mt-1">{stats.totalComments}</p>
            </div>
            <span className="text-4xl opacity-80">💬</span>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-purple-500 to-purple-700 text-white sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">Member Since</p>
              <p className="text-lg font-bold mt-1">
                {profile?.createdAt ? formatDate(profile.createdAt) : 'N/A'}
              </p>
            </div>
            <span className="text-4xl opacity-80">👤</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Blogs */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">My Recent Blogs</h2>
              <Link to="/my-blogs" className="text-sm text-primary-600 hover:text-primary-800 font-medium">
                View all →
              </Link>
            </div>

            {recentBlogs.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500 mb-4">You haven't created any blogs yet.</p>
                <Link to="/create-blog" className="btn-primary">
                  Create Your First Blog
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-gray-100">
                {recentBlogs.map((blog) => (
                  <li key={blog._id} className="py-4 first:pt-0 last:pb-0">
                    <Link to={`/blog/${blog._id}`} className="group block">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors">
                            {blog.title}
                          </h3>
                          <p className="text-sm text-gray-500 mt-1">
                            {blog.category} · {formatDate(blog.createdAt)}
                          </p>
                        </div>
                        <span className="text-primary-600 opacity-0 group-hover:opacity-100 transition-opacity">
                          →
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Profile Info */}
        <div>
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Profile Information</h2>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center text-2xl font-bold text-primary-700">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-lg">{profile?.name || user?.name}</p>
                <p className="text-sm text-gray-500">{profile?.email || user?.email}</p>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-gray-50">
                <span className="text-gray-500">Name</span>
                <span className="font-medium text-gray-900">{profile?.name}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-50">
                <span className="text-gray-500">Email</span>
                <span className="font-medium text-gray-900">{profile?.email}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-500">Joined</span>
                <span className="font-medium text-gray-900">
                  {profile?.createdAt ? formatDate(profile.createdAt) : 'N/A'}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-100">
              <Link to="/create-blog" className="btn-primary w-full text-center block">
                Create New Blog
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
