const setupSocketHandlers = (io) => {
  io.on('connection', (socket) => {
    console.log(`🔌 New client connected: ${socket.id}`);
    
    // Send current todos to newly connected client
    socket.emit('todos:initial', {
      message: 'Welcome to Real-Time Todo App!',
      timestamp: new Date().toISOString()
    });

    // Handle client disconnection
    socket.on('disconnect', () => {
      console.log(`🔌 Client disconnected: ${socket.id}`);
    });

    // Handle real-time todo updates
    socket.on('todo:create', (todoData) => {
      console.log('📝 Todo creation requested:', todoData);
      // Broadcast to all other clients
      socket.broadcast.emit('todo:created', todoData);
    });

    socket.on('todo:update', (todoData) => {
      console.log('✏️ Todo update requested:', todoData);
      // Broadcast to all other clients
      socket.broadcast.emit('todo:updated', todoData);
    });

    socket.on('todo:delete', (todoId) => {
      console.log('🗑️ Todo deletion requested:', todoId);
      // Broadcast to all other clients
      socket.broadcast.emit('todo:deleted', { id: todoId });
    });

    socket.on('todo:toggle', (todoData) => {
      console.log('🔄 Todo toggle requested:', todoData);
      // Broadcast to all other clients
      socket.broadcast.emit('todo:toggled', todoData);
    });

    // Handle typing indicators
    socket.on('user:typing', (data) => {
      socket.broadcast.emit('user:typing', {
        userId: socket.id,
        isTyping: data.isTyping
      });
    });

    // Handle user activity
    socket.on('user:activity', (data) => {
      socket.broadcast.emit('user:activity', {
        userId: socket.id,
        action: data.action,
        timestamp: new Date().toISOString()
      });
    });
  });

  // Make io available to routes
  io.on('connection', (socket) => {
    socket.on('setup:io', () => {
      socket.app = socket.server;
      socket.app.set('io', io);
    });
  });
};

module.exports = {
  setupSocketHandlers
};
