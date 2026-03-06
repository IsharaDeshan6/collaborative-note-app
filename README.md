# Collaborative Note-Taking Web App

> **Track C Assessment** - MERN Stack (MongoDB, Express, React, Node.js) with JWT authentication, full-text search, collaborator management, and Tailwind CSS styling.

A professional, full-stack collaborative note-taking application featuring modern design, real-time updates, and seamless user experience across all devices.

---

## 🎯 Assessment Requirements Met

✅ **MERN Stack** - MongoDB, Express.js, React 19, Node.js  
✅ **JWT Authentication** - Secure token-based auth with bcrypt password hashing  
✅ **Full-Text Search** - Search notes by title and content with debouncing  
✅ **Collaborator Management** - Add/remove collaborators via email  
✅ **Rich Text Interface** - Clean textarea editor (React 19 compatible)  
✅ **Tailwind CSS** - Modern, responsive styling with glassmorphism  
✅ **Full CRUD** - Create, Read, Update, Delete with soft deletes  
✅ **Responsive Design** - Mobile-first approach, works on all screen sizes  

---

## 🚀 Tech Stack

### Frontend
- **React 19.2.0** - Latest React with improved performance
- **TypeScript** - Type-safe development
- **Vite 7.3.1** - Lightning-fast build tool and dev server
- **React Router 7.13.1** - Client-side routing with protected routes
- **Tailwind CSS 4.2.1** - Utility-first CSS with modern gradient syntax
- **shadcn/ui** - Accessible, customizable UI components
- **Axios 1.13.6** - HTTP client with request/response interceptors
- **Sonner** - Beautiful toast notifications

### Backend
- **Node.js** (ES Modules) - JavaScript runtime
- **Express 4.19.2** - Fast, minimalist web framework
- **MongoDB Atlas** - Cloud-hosted NoSQL database
- **Mongoose 8.3.0** - Elegant MongoDB object modeling
- **JWT (jsonwebtoken 9.0.2)** - Secure authentication tokens
- **bcryptjs 2.4.3** - Password hashing and salting
- **CORS** - Cross-origin resource sharing enabled
- **dotenv** - Environment variable management

---

## ✨ Key Features

### 🔐 Authentication & Security
- User registration with validation (name, email, password)
- Secure login with JWT tokens (7-day expiration)
- Password hashing using bcrypt with salt rounds
- Protected API routes and frontend pages
- Auto-redirect for unauthenticated users
- Token stored securely in localStorage

### 📝 Note Management
- **Create Notes** - Dialog-based creation with title and description
- **Edit Notes** - Full-page editor with auto-save functionality
- **Delete Notes** - Soft delete (archived, not permanently removed)
- **View Notes** - Grid layout with responsive columns (1-4 based on screen size)
- **Note Preview** - Card view with title, content snippet, and metadata
- **Timestamps** - Track creation and last update times

### 🔍 Search & Organization
- **Full-Text Search** - Search across note titles and content
- **Debounced Search** - 300ms delay for optimized performance
- **Pagination** - Server-side pagination (12 notes per page)
- **Empty States** - Helpful messages when no notes found
- **Loading States** - Skeleton loaders during data fetch

### 👥 Collaboration
- **Add Collaborators** - Invite users by email address
- **View Collaborators** - See all users with access to a note
- **Remove Collaborators** - Revoke access when needed
- **Badge Indicators** - Visual count of collaborators on note cards
- **Access Control** - Only owners and collaborators can view/edit notes

### 🎨 Modern UI/UX
- **Gradient Backgrounds** - Subtle linear gradients throughout
- **Glassmorphism** - Frosted glass effects on cards and navbar
- **Smooth Animations** - Hover effects, scale transforms, transitions
- **Responsive Design** - Breakpoints: mobile (1 col), tablet (2 col), desktop (3 col), large (4 col)
- **Enhanced Shadows** - Colored shadows for depth (shadow-primary/20)
- **Icon Animations** - Rotating and scaling micro-interactions
- **Gradient Text** - Eye-catching gradient headings
- **Toast Notifications** - User feedback for all actions

---

## 📦 Installation & Setup

### Prerequisites

- **Node.js** v18+ and npm
- **MongoDB Atlas** account (or local MongoDB)
- **Git** for version control

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd note-app
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file from example
cp .env.example .env

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── Sidebar.tsx     # Navigation sidebar
│   ├── Navbar.tsx      # Top navigation bar
│   ├── SearchBar.tsx   # Search functionality
│   ├── UserMenu.tsx    # User dropdown menu
│   ├── NoteCard.tsx    # Note preview card
│   ├── NotesGrid.tsx   # Grid layout for notes
│   └── CollaboratorDialog.tsx  # Manage collaborators
├── pages/              # Page components
│   ├── Login.tsx       # Login page
│   ├── Register.tsx    # Registration page
│   ├── Dashboard.tsx   # Main dashboard
│   └── NoteEditor.tsx  # Note editing page
├── context/            # React context providers
│   └── AuthContext.tsx # Authentication context
├── services/           # API service layer
│   ├── api.ts          # Axios configuration
│   ├── authService.ts  # Authentication API
│   └── noteService.ts  # Notes API
├── routes/             # Routing configuration
│   └── ProtectedRoute.tsx  # Route protection
├── types/              # TypeScript type definitions
│   ├── user.ts         # User-related types
│   └── note.ts         # Note-related types
├── lib/                # Utility functions
│   ├── utils.ts        # General utilities
│   └── date-utils.ts   # Date formatting
└── hooks/              # Custom React hooks
    └── useAuth.ts      # Authentication hook
```

## 🔌 API Endpoints

The frontend expects the following API endpoints:

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Notes
- `GET /api/notes` - Get all notes (with pagination & search)
- `GET /api/notes/:id` - Get single note
- `POST /api/notes` - Create new note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note (soft delete)

### Collaborators
- `POST /api/notes/:id/collaborators` - Add collaborator
- `DELETE /api/notes/:id/collaborators/:collaboratorId` - Remove collaborator

## 🎨 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📱 Pages and Routes

- `/` - Dashboard (protected)
- `/login` - Login page
- `/register` - Registration page
- `/note/:id` - Note editor (protected)

## 🔐 Authentication Flow

1. User registers or logs in
2. JWT token is stored in localStorage
3. Token is automatically attached to API requests
4. Protected routes check authentication status
5. Invalid/expired tokens redirect to login

## 🎨 UI Components

The app uses shadcn/ui components:
- Button
- Card
- Input
- Textarea
- Avatar
- Badge
- Dropdown Menu
- Dialog
- Separator
- Scroll Area
- Sheet
- Tabs
- Skeleton
- Sonner (Toast notifications)

## 🔧 Configuration

### TypeScript
- Strict mode enabled
- Path aliases configured (`@/*`)
- Type checking on build

### Tailwind CSS
- Custom color scheme
- Dark mode support
- Custom radius variables

### Vite
- React plugin
- Tailwind CSS plugin
- Path resolution

## 🚀 Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Preview the build**
   ```bash
   npm run preview
   ```

3. **Deploy** the `dist` folder to your hosting provider

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:3000/api` |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🐛 Known Issues

- React Quill may show peer dependency warnings with React 19 (functionality not affected)
- Use `--legacy-peer-deps` flag if installing new packages

## 💡 Tips

- The app uses localStorage for token storage
- Tokens are automatically refreshed on valid API responses
- Search has a 300ms debounce for better performance
- Notes are soft-deleted (not permanently removed)

## 🔮 Future Enhancements

- Real-time collaboration
- Markdown support
- File attachments
- Nested folders
- Tags and categories
- Export to PDF
- Offline support

---

Built with ❤️ using React, TypeScript, and modern web technologies.
