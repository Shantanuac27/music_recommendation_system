# React + Vite

# MusicStream - Full Stack Music Streaming Application

A complete music streaming application built with React, Node.js, Express, and MongoDB.

## Features

- 🎵 **Music Streaming**: Stream music from Audius API
- 🔐 **User Authentication**: Secure signup, login, and password reset
- ❤️ **Like Songs**: Save favorite songs to your personal collection
- 📱 **Responsive Design**: Works on all devices
- 🎧 **Audio Player**: Full-featured player with progress bar and controls
- 🔍 **Search & Categories**: Search songs and browse by categories

## Tech Stack

### Frontend
- React 19
- React Router DOM
- Vite
- CSS3 with responsive design

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd musicstream
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up MongoDB**
   
   **Option A: Local MongoDB**
   - Install MongoDB on your system
   - Start MongoDB service
   - The app will connect to `mongodb://localhost:27017/musicstream`
   
   **Option B: MongoDB Atlas (Cloud)**
   - Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Create a new cluster
   - Get your connection string
   - Update `.env` file with your connection string

4. **Configure Environment Variables**
   ```bash
   # Copy the example env file
   cp .env .env.local
   
   # Edit .env file with your settings
   MONGODB_URI=mongodb://localhost:27017/musicstream
   JWT_SECRET=your-super-secret-jwt-key
   PORT=5000
   ```

5. **Start the application**
   ```bash
   # Start both frontend and backend
   npm run dev:full
   
   # Or start them separately:
   # Backend: npm run server
   # Frontend: npm run dev
   ```

6. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## MongoDB Setup Guide

### Local MongoDB Installation

1. **Download MongoDB**
   - Visit [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - Download MongoDB Community Server for your OS

2. **Install MongoDB**
   - Follow installation instructions for your operating system
   - Start MongoDB service

3. **Verify Installation**
   ```bash
   # Check if MongoDB is running
   mongosh
   ```

### MongoDB Atlas (Cloud) Setup

1. **Create Account**
   - Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Sign up for free account

2. **Create Cluster**
   - Click "Create a New Cluster"
   - Choose free tier (M0)
   - Select region closest to you
   - Click "Create Cluster"

3. **Setup Database Access**
   - Go to "Database Access" in left sidebar
   - Click "Add New Database User"
   - Create username and password
   - Give "Read and write to any database" permission

4. **Setup Network Access**
   - Go to "Network Access" in left sidebar
   - Click "Add IP Address"
   - Add your current IP or use 0.0.0.0/0 for development

5. **Get Connection String**
   - Go to "Clusters" and click "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Update your `.env` file

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with token
- `GET /api/auth/me` - Get current user (protected)

### User
- `GET /api/user/liked-songs` - Get user's liked songs (protected)
- `POST /api/user/toggle-like` - Toggle like status for a song (protected)
- `PUT /api/user/profile` - Update user profile (protected)

## Database Schema

### User Model
```javascript
{
  username: String (required, unique),
  email: String (required, unique),
  password: String (required, hashed),
  likedSongs: [{
    songId: String,
    songData: Object,
    likedAt: Date
  }],
  resetPasswordToken: String,
  resetPasswordExpires: Date,
  avatar: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Development

### Project Structure
```
musicstream/
├── src/                    # Frontend React app
│   ├── components/         # React components
│   ├── context/           # React context providers
│   ├── pages/             # Page components
│   └── services/          # API services
├── server/                # Backend Node.js app
│   ├── models/            # MongoDB models
│   ├── routes/            # Express routes
│   ├── middleware/        # Custom middleware
│   └── server.js          # Main server file
└── .env                   # Environment variables
```

### Available Scripts
- `npm run dev` - Start frontend development server
- `npm run server` - Start backend server
- `npm run dev:full` - Start both frontend and backend
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Security Features

- 🔒 **Password Hashing**: Passwords are hashed using bcryptjs
- 🎫 **JWT Tokens**: Secure authentication with JSON Web Tokens
- 🛡️ **Input Validation**: Server-side validation for all inputs
- 🚫 **CORS Protection**: Configured CORS for secure API access
- 🔐 **Protected Routes**: Authentication required for sensitive operations

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

If you encounter any issues:
1. Check the console for error messages
2. Ensure MongoDB is running
3. Verify environment variables are set correctly
4. Check that all dependencies are installed

For additional help, please open an issue in the repository.

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Original Vite Template Info

This project was bootstrapped with Vite React template. Two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh