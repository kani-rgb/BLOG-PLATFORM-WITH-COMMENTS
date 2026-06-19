import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getPosts, getRecentPosts } from '../services/postService';
import BlogCard from '../components/BlogCard';
import Pagination from '../components/Pagination';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { CATEGORIES, SORT_OPTIONS, POSTS_PER_PAGE } from '../utils/constants';
import { formatDate } from '../utils/formatDate';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [recentPosts, setRecentPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('latest');
  const [searchInput, setSearchInput] = useState('');

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page,
        limit: POSTS_PER_PAGE,
        sort,
      };
      if (search) params.search = search;
      if (category !== 'All') params.category = category;

      const data = await getPosts(params);
      setPosts(data.posts);
      setTotalPages(data.pages);
    } catch {
      setPosts([]);
    } finally {
      setLoading(false);
    }
  }, [page, search, category, sort]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  useEffect(() => {
    getRecentPosts().then(setRecentPosts).catch(() => setRecentPosts([]));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    setPage(1);
  };

  const handleSortChange = (e) => {
    setSort(e.target.value);
    setPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Discover Amazing <span className="text-primary-600">Stories</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Explore blogs from our community. Share your thoughts, read inspiring content, and connect through comments.
        </p>
      </section>

      {/* Search & Filter */}
      <section className="card mb-8">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search blogs by title..."
              className="input-field"
            />
          </div>
          <select value={category} onChange={handleCategoryChange} className="input-field md:w-48">
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
          <select value={sort} onChange={handleSortChange} className="input-field md:w-48">
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <button type="submit" className="btn-primary md:w-auto">
            Search
          </button>
        </form>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="py-20">
              <LoadingSpinner size="lg" className="mx-auto" />
            </div>
          ) : posts.length === 0 ? (
            <EmptyState
              icon="📭"
              title="No blogs found"
              description="Try adjusting your search or filter criteria, or be the first to create a blog post!"
              action={
                <Link to="/create-blog" className="btn-primary">
                  Create a Blog
                </Link>
              }
            />
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {posts.map((post) => (
                  <BlogCard key={post._id} post={post} />
                ))}
              </div>
              <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
            </>
          )}
        </div>

        {/* Sidebar - Recent Posts */}
        <aside className="lg:col-span-1">
          <div className="card sticky top-24">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Posts</h2>
            {recentPosts.length === 0 ? (
              <p className="text-sm text-gray-500">No recent posts yet.</p>
            ) : (
              <ul className="space-y-4">
                {recentPosts.map((post) => (
                  <li key={post._id}>
                    <Link to={`/blog/${post._id}`} className="group block">
                      <h3 className="text-sm font-medium text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-xs text-gray-400 mt-1">
                        {post.author?.name} · {formatDate(post.createdAt)}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Home;
