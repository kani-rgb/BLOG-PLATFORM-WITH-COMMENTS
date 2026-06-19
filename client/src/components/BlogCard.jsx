import { Link } from 'react-router-dom';
import { formatDate, truncateText } from '../utils/formatDate';

const categoryColors = {
  Technology: 'bg-blue-100 text-blue-800',
  Lifestyle: 'bg-purple-100 text-purple-800',
  Travel: 'bg-green-100 text-green-800',
  Food: 'bg-orange-100 text-orange-800',
  Health: 'bg-red-100 text-red-800',
  Business: 'bg-yellow-100 text-yellow-800',
  Other: 'bg-gray-100 text-gray-800',
};

const BlogCard = ({ post, showActions = false, onEdit, onDelete }) => {
  return (
    <article className="card hover:shadow-md transition-shadow duration-200 flex flex-col">
      <div className="flex items-start justify-between gap-2 mb-3">
        <span
          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
            categoryColors[post.category] || categoryColors.Other
          }`}
        >
          {post.category}
        </span>
        <time className="text-xs text-gray-400">{formatDate(post.createdAt)}</time>
      </div>

      <Link to={`/blog/${post._id}`} className="group flex-1">
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors mb-2 line-clamp-2">
          {post.title}
        </h3>
        <p className="text-gray-600 text-sm line-clamp-3 mb-4">{truncateText(post.content)}</p>
      </Link>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-sm font-semibold text-primary-700">
            {post.author?.name?.charAt(0).toUpperCase()}
          </div>
          <span className="text-sm text-gray-600">{post.author?.name}</span>
        </div>

        {showActions ? (
          <div className="flex gap-2">
            <button onClick={() => onEdit(post._id)} className="text-sm text-primary-600 hover:text-primary-800 font-medium">
              Edit
            </button>
            <button onClick={() => onDelete(post._id)} className="text-sm text-red-600 hover:text-red-800 font-medium">
              Delete
            </button>
          </div>
        ) : (
          <Link to={`/blog/${post._id}`} className="text-sm text-primary-600 hover:text-primary-800 font-medium">
            Read more →
          </Link>
        )}
      </div>
    </article>
  );
};

export default BlogCard;
