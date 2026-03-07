# Note App Backend API

Backend API server for the Note App - a collaborative note-taking application.

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Features

✅ User authentication (register/login)
✅ JWT token-based authorization
✅ CRUD operations for notes
✅ Rich text content storage
✅ Collaborator management
✅ Search functionality
✅ Soft delete for notes
✅ Input validation
✅ Error handling

## Installation

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

### Setup Steps

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   ```

4. **Edit `.env` file**

   For local MongoDB:
   ```env
   NODE_ENV=development
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/noteapp
   JWT_SECRET=your_super_secret_key_min_32_characters
   JWT_EXPIRE=7d
   CORS_ORIGIN=http://localhost:5173
   ```

   For MongoDB Atlas:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/noteapp
   ```

5. **Start MongoDB** (if using local)
   ```bash
   # Windows
   mongod

   # macOS/Linux
   sudo systemctl start mongod
   ```

6. **Start the server**
   ```bash
   # Development mode (with auto-reload)
   npm run dev

   # Production mode
   npm start
   ```

   Server will run on `http://localhost:3000`

## Project Structure

```
backend/
├── config/
│   └── db.js              # Database connection
├── controllers/
│   ├── authController.js  # Authentication logic
│   ├── noteController.js  # Notes CRUD logic
│   └── collaboratorController.js  # Collaborator logic
├── middleware/
│   ├── auth.js           # JWT authentication
│   ├── error.js          # Error handling
│   └── validate.js       # Input validation
├── models/
│   ├── User.js           # User schema
│   ├── Note.js           # Note schema
│   └── Collaborator.js   # Collaborator schema
├── routes/
│   ├── auth.js           # Auth routes
│   ├── notes.js          # Note routes
│   └── collaborators.js  # Collaborator routes
├── utils/
│   └── jwt.js            # JWT utilities
├── .env                  # Environment variables
├── .env.example          # Example environment file
├── server.js             # Entry point
└── package.json          # Dependencies
```

## API Endpoints

### Authentication

```
POST   /api/auth/register  - Register new user
POST   /api/auth/login     - Login user
GET    /api/auth/profile   - Get user profile (protected)
```

### Notes

```
GET    /api/notes          - Get all notes (with pagination & search)
POST   /api/notes          - Create new note
GET    /api/notes/:id      - Get single note
PUT    /api/notes/:id      - Update note
DELETE /api/notes/:id      - Delete note (soft delete)
```

### Collaborators

```
POST   /api/notes/:noteId/collaborators               - Add collaborator
DELETE /api/notes/:noteId/collaborators/:collaboratorId - Remove collaborator
```

## Database Models

### User
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Note
```javascript
{
  title: String (default: 'Untitled'),
  content: String,
  owner: ObjectId (ref: User),
  deletedAt: Date (null for active notes),
  createdAt: Date,
  updatedAt: Date
}
```

### Collaborator
```javascript
{
  note: ObjectId (ref: Note),
  user: ObjectId (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

## Authentication

API uses **JWT Bearer Token** authentication.

**Request Header:**
```
Authorization: Bearer <your_jwt_token>
```

**Token Expiration:** 7 days (configurable)

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` or `production` |
| `PORT` | Server port | `3000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/noteapp` |
| `JWT_SECRET` | JWT signing secret | Min 32 characters |
| `JWT_EXPIRE` | Token expiration time | `7d`, `24h`, etc. |
| `CORS_ORIGIN` | Allowed CORS origin | `http://localhost:5173` |

## Scripts

```bash
npm start      # Start production server
npm run dev    # Start dev server with nodemon
```

## Error Responses

All errors return consistent JSON format:

```json
{
  "message": "Error description",
  "errors": ["Optional array of specific errors"]
}
```

**Status Codes:**
- `200` - Success
- `201` - Created
- `204` - No Content (success, no response body)
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (authentication required)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Input validation and sanitization
- MongoDB injection prevention
- CORS configuration
- Environment variable protection

## MongoDB Setup

### Option 1: Local MongoDB

1. **Install MongoDB Community Edition**
   - Windows: Download from mongodb.com
   - macOS: `brew install mongodb-community`
   - Linux: Follow official docs

2. **Start MongoDB**
   ```bash
   mongod
   ```

3. **Connection String**
   ```
   mongodb://localhost:27017/noteapp
   ```

### Option 2: MongoDB Atlas (Cloud)

1. **Create account** at mongodb.com/atlas
2. **Create cluster** (free tier available)
3. **Get connection string**
4. **Whitelist IP** or allow from anywhere
5. **Create database user**
6. **Update .env** with Atlas URI

Example Atlas URI:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/noteapp?retryWrites=true&w=majority
```

## Testing the API

### Using cURL

**Register:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Get Notes:**
```bash
curl -X GET http://localhost:3000/api/notes \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Using Postman

1. Import API endpoints
2. Set Authorization header with Bearer token
3. Test all endpoints

## Troubleshooting

### MongoDB Connection Error

```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solution:** Ensure MongoDB is running
```bash
# Start MongoDB service
mongod

# Or check if running
ps aux | grep mongod
```

### JWT Token Invalid

```
401 Unauthorized - Invalid token
```

**Solution:** 
- Check JWT_SECRET matches between requests
- Verify token hasn't expired
- Ensure proper Authorization header format

### Port Already in Use

```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3000 | xargs kill
```

## Development Tips

1. **Auto-reload:** Use `npm run dev` for development
2. **Logging:** Morgan logs all requests in dev mode
3. **Debugging:** Add `console.log` or use debugger
4. **Testing:** Test with Postman or cURL
5. **Validation:** All inputs are validated

## Production Deployment

1. **Set environment to production**
   ```env
   NODE_ENV=production
   ```

2. **Use strong JWT secret**
   ```bash
   # Generate secure secret
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

3. **Use MongoDB Atlas or production database**

4. **Set proper CORS origins**

5. **Deploy to:**
   - Heroku
   - Render
   - Railway
   - DigitalOcean
   - AWS/Azure/GCP

## License

MIT

---

**Backend is ready!** Start the server and connect your frontend. 🚀
