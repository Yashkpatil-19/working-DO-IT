const { v4: uuidv4 } = require('uuid');

// In-memory storage for todos (in production, this would be a database)
let todos = [
  {
    id: '1',
    text: 'Welcome to Real-Time Todo App!',
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '2',
    text: 'Add your first todo item',
    completed: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// Get all todos
const getAllTodos = (req, res) => {
  try {
    res.json({
      success: true,
      data: todos,
      count: todos.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch todos',
      message: error.message
    });
  }
};

// Create a new todo
const createTodo = (req, res) => {
  try {
    const { text } = req.body;
    
    if (!text || text.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Todo text is required'
      });
    }

    const newTodo = {
      id: uuidv4(),
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    todos.push(newTodo);

    // Emit real-time update to all connected clients
    req.app.get('io').emit('todo:created', newTodo);

    res.status(201).json({
      success: true,
      data: newTodo,
      message: 'Todo created successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create todo',
      message: error.message
    });
  }
};

// Update a todo
const updateTodo = (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;

    if (!text || text.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Todo text is required'
      });
    }

    const todoIndex = todos.findIndex(todo => todo.id === id);
    
    if (todoIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found'
      });
    }

    todos[todoIndex] = {
      ...todos[todoIndex],
      text: text.trim(),
      updatedAt: new Date().toISOString()
    };

    // Emit real-time update to all connected clients
    req.app.get('io').emit('todo:updated', todos[todoIndex]);

    res.json({
      success: true,
      data: todos[todoIndex],
      message: 'Todo updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update todo',
      message: error.message
    });
  }
};

// Delete a todo
const deleteTodo = (req, res) => {
  try {
    const { id } = req.params;
    
    const todoIndex = todos.findIndex(todo => todo.id === id);
    
    if (todoIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found'
      });
    }

    const deletedTodo = todos[todoIndex];
    todos.splice(todoIndex, 1);

    // Emit real-time update to all connected clients
    req.app.get('io').emit('todo:deleted', { id });

    res.json({
      success: true,
      data: deletedTodo,
      message: 'Todo deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete todo',
      message: error.message
    });
  }
};

// Toggle todo completion status
const toggleTodo = (req, res) => {
  try {
    const { id } = req.params;
    
    const todoIndex = todos.findIndex(todo => todo.id === id);
    
    if (todoIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found'
      });
    }

    todos[todoIndex] = {
      ...todos[todoIndex],
      completed: !todos[todoIndex].completed,
      updatedAt: new Date().toISOString()
    };

    // Emit real-time update to all connected clients
    req.app.get('io').emit('todo:toggled', todos[todoIndex]);

    res.json({
      success: true,
      data: todos[todoIndex],
      message: 'Todo toggled successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to toggle todo',
      message: error.message
    });
  }
};

module.exports = {
  getAllTodos,
  createTodo,
  updateTodo,
  deleteTodo,
  toggleTodo
};
