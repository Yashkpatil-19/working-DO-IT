# Real-Time Collaborative Todo App

A modern, real-time collaborative todo application built with React, Node.js, Express, and Socket.IO. Features immersive cursor interactions, beautiful animations, and instant synchronization across all connected clients.

## 🚀 Features

- **Real-Time Sync**: Todos update instantly across all connected devices
- **Collaborative**: Multiple users can work on the same todo list simultaneously
- **Modern UI**: Beautiful gradient design with glassmorphism effects
- **Immersive Interactions**: Custom cursor effects and smooth animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **CRUD Operations**: Create, Read, Update, Delete todos with real-time updates
- **Connection Status**: Visual indicators for real-time connection status

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library
- **React Router** - Multi-page navigation
- **Framer Motion** - Smooth animations and transitions
- **Socket.IO Client** - Real-time communication
- **Axios** - HTTP client for API calls
- **Lucide React** - Beautiful icons

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Socket.IO** - Real-time bidirectional communication
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - API protection

## 📁 Project Structure

```
real-time-todo-app/
├── client/                 # React frontend
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── CursorEffect.js
│       │   ├── TodoForm.js
│       │   └── TodoItem.js
│       ├── pages/
│       │   ├── LandingPage.js
│       │   └── TodoPage.js
│       ├── App.js
│       ├── index.js
│       └── styles.css
├── controllers/
│   ├── socketController.js
│   └── todoController.js
├── routes/
│   └── todoRoutes.js
├── package.json
├── server.js
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd real-time-todo-app
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   NODE_ENV=development
   CLIENT_URL=http://localhost:3000
   ```

5. **Start the development servers**

   **Option 1: Run both servers separately**
   ```bash
   # Terminal 1 - Start backend server
   npm run dev
   
   # Terminal 2 - Start frontend server
   npm run client
   ```

   **Option 2: Run both with a single command**
   ```bash
   # Install concurrently for running both servers
   npm install -g concurrently
   
   # Add this script to package.json
   "dev:full": "concurrently \"npm run dev\" \"npm run client\""
   
   # Run both servers
   npm run dev:full
   ```

6. **Open your browser**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📖 API Endpoints

### REST API
- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo
- `PATCH /api/todos/:id/toggle` - Toggle todo completion
- `GET /api/health` - Health check

### WebSocket Events
- `todo:created` - New todo created
- `todo:updated` - Todo updated
- `todo:deleted` - Todo deleted
- `todo:toggled` - Todo completion toggled
- `user:typing` - User typing indicator
- `user:activity` - User activity broadcast

## 🎨 Features in Detail

### Landing Page (`/`)
- Immersive hero section with gradient text
- Feature showcase with animated cards
- Technology stack display
- Smooth page transitions
- Custom cursor effects

### Todo Page (`/todo`)
- Real-time todo management
- Connection status indicator
- Live user count
- Smooth animations for all interactions
- Responsive design for all devices

### Real-Time Features
- **Instant Updates**: Changes appear immediately across all clients
- **Connection Status**: Visual indicators for WebSocket connection
- **User Activity**: See when other users are active
- **Typing Indicators**: Know when someone is editing (future enhancement)

## 🔧 Development

### Available Scripts

```bash
# Backend
npm start          # Start production server
npm run dev        # Start development server with nodemon

# Frontend
npm run client     # Start React development server
npm run build      # Build for production

# Combined
npm run dev:full   # Start both servers (requires concurrently)
```

### Code Structure

The application follows a clean architecture pattern:

- **Controllers**: Handle business logic and data manipulation
- **Routes**: Define API endpoints and request handling
- **Components**: Reusable UI components with proper separation of concerns
- **Pages**: Main application views with routing
- **Services**: API communication and data management

## 🐛 Known Issues & Debug Notes

See `debug-notes.txt` for intentional bugs and their fixes.

## 🚀 Deployment

### Heroku Deployment
1. Create a Heroku app
2. Set environment variables in Heroku dashboard
3. Deploy using Heroku CLI or GitHub integration

### Vercel Deployment (Frontend)
1. Connect your GitHub repository to Vercel
2. Set build command: `cd client && npm install && npm run build`
3. Set output directory: `client/build`

### Railway/Render Deployment (Backend)
1. Connect your repository
2. Set environment variables
3. Deploy automatically on push

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- React team for the amazing framework
- Socket.IO for real-time capabilities
- Framer Motion for smooth animations
- Lucide for beautiful icons

---

**Built with ❤️ by Master Backend Developer**
