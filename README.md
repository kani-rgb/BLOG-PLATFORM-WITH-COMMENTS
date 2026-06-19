# Blog Platform with Comments

A full-stack blog platform built with React, Node.js, Express, and MongoDB. Users can register, create blog posts, comment on posts, and manage their content through a modern dashboard.

## Tech Stack

### Frontend
- React.js + Vite
- React Router DOM
- Axios
- Tailwind CSS
- React Toastify

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs
- dotenv + CORS

## Project Structure

```
blog-platform-with-comments/
├── client/                          # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/              # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── BlogCard.jsx
│   │   │   ├── BlogForm.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── ConfirmModal.jsx
│   │   │   ├── Pagination.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx      # Authentication state management
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── BlogDetails.jsx
│   │   │   ├── CreateBlog.jsx
│   │   │   ├── EditBlog.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── MyBlogs.jsx
│   │   ├── services/
│   │   │   ├── api.js               # Axios instance with interceptors
│   │   │   ├── authService.js
│   │   │   ├── postService.js
│   │   │   └── commentService.js
│   │   ├── utils/
│   │   │   ├── constants.js
│   │   │   └── formatDate.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── vite.config.js
├── server/                          # Express backend
│   ├── config/
│   │   └── db.js                    # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── postController.js
│   │   └── commentController.js
│   ├── middleware/
│   │   ├── auth.js                  # JWT protection
│   │   ├── asyncHandler.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Post.js
│   │   └── Comment.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── postRoutes.js
│   │   └── commentRoutes.js
│   ├── seed/
│   │   └── seed.js                  # Sample data
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── README.md
```

## Features

- **Authentication**: Register, login, JWT-based auth, protected routes
- **Blog CRUD**: Create, read, update, delete blog posts
- **Comments**: Add and delete comments on blog posts
- **Dashboard**: Stats, recent blogs, profile information
- **Search & Filter**: Search by title, filter by category, sort by date
- **Pagination**: Paginated blog listing
- **Responsive UI**: Mobile-friendly design with Tailwind CSS
- **Toast Notifications**: User feedback for all actions
- **Confirmation Modals**: Before deleting posts or comments

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [MongoDB](https://www.mongodb.com/) (local or MongoDB Atlas)

### 1. Clone and Install

```bash
# Navigate to project
cd blog-platform-with-comments

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 2. Environment Setup

**Backend** — copy `server/.env.example` to `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blog-platform
JWT_SECRET=your_super_secret_jwt_key_change_in_production
```

**Frontend** — copy `client/.env.example` to `client/.env`:

```env
VITE_API_URL=http://localhost:5000
```

### 3. Connect MongoDB

#### Option A: Local MongoDB

1. Install MongoDB Community Edition
2. Start the MongoDB service
3. Use `MONGODB_URI=mongodb://localhost:27017/blog-platform` in your `.env`

#### Option B: MongoDB Atlas (Cloud)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster (free tier M0)
3. Go to **Database Access** → Add a database user with password
4. Go to **Network Access** → Add IP Address → Allow access from anywhere (`0.0.0.0/0`) for development
5. Click **Connect** on your cluster → **Connect your application**
6. Copy the connection string and replace `<password>` with your user password:

```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/blog-platform?retryWrites=true&w=majority
```

### 4. Seed Database (Optional)

```bash
cd server
npm run seed
```

**Test credentials after seeding:**
| Email | Password |
|-------|----------|
| john@example.com | password123 |
| jane@example.com | password123 |
| admin@example.com | admin123 |

### 5. Run the Application

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## API Endpoints

### Authentication
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login user |
| GET | `/api/auth/profile` | Private | Get user profile & stats |

### Blog Posts
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/posts` | Public | Get all posts (search, filter, paginate) |
| GET | `/api/posts/recent` | Public | Get 5 most recent posts |
| GET | `/api/posts/:id` | Public | Get single post |
| POST | `/api/posts` | Private | Create new post |
| PUT | `/api/posts/:id` | Private | Update own post |
| DELETE | `/api/posts/:id` | Private | Delete own post |
| GET | `/api/posts/user/myblogs` | Private | Get logged-in user's posts |

### Comments
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/comments/:postId` | Public | Get comments for a post |
| POST | `/api/comments/:postId` | Private | Add comment to a post |
| DELETE | `/api/comments/:commentId` | Private | Delete own comment |

### Query Parameters (GET /api/posts)
- `page` — Page number (default: 1)
- `limit` — Posts per page (default: 6)
- `search` — Search by title
- `category` — Filter by category
- `sort` — `latest`, `oldest`, or `title`

## Deployment

### Backend on Render

1. Push your code to GitHub
2. Go to [Render](https://render.com) → **New** → **Web Service**
3. Connect your repository
4. Configure:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add environment variables:
   - `PORT` = `5000`
   - `MONGODB_URI` = your Atlas connection string
   - `JWT_SECRET` = a strong random secret
6. Deploy and copy your Render URL (e.g., `https://your-app.onrender.com`)

### Frontend on Vercel

1. Go to [Vercel](https://vercel.com) → **Add New Project**
2. Import your GitHub repository
3. Configure:
   - **Root Directory**: `client`
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add environment variable:
   - `VITE_API_URL` = your Render backend URL
5. Deploy

### MongoDB Atlas (Production)

1. Create a production cluster on MongoDB Atlas
2. Create a dedicated database user with strong password
3. Restrict network access to your Render server IP (or use `0.0.0.0/0` with strong credentials)
4. Use the Atlas connection string in Render's `MONGODB_URI`

### Post-Deployment Checklist

- [ ] Update `VITE_API_URL` on Vercel to point to Render backend
- [ ] Ensure CORS is enabled on backend (already configured)
- [ ] Use strong `JWT_SECRET` in production
- [ ] Run seed script against production DB if needed
- [ ] Test all auth flows on deployed URLs

## Scripts

### Server
```bash
npm start       # Production
npm run dev     # Development with nodemon
npm run seed    # Seed database
```

### Client
```bash
npm run dev     # Development server
npm run build   # Production build
npm run preview # Preview production build
```

## License

MIT
