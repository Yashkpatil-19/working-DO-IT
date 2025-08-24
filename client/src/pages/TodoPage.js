import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  ArrowLeft, 
  Users,
  Wifi,
  WifiOff
} from 'lucide-react';
import io from 'socket.io-client';
import axios from 'axios';
import TodoItem from '../components/TodoItem';
import TodoForm from '../components/TodoForm';

const TodoPage = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState(0);
  const [editingTodo, setEditingTodo] = useState(null);
  const socketRef = useRef(null);

  useEffect(() => {
    // Initialize Socket.IO connection
    socketRef.current = io(process.env.REACT_APP_SERVER_URL || 'http://localhost:5000');

    socketRef.current.on('connect', () => {
      console.log('Connected to server');
      setIsConnected(true);
    });

    socketRef.current.on('disconnect', () => {
      console.log('Disconnected from server');
      setIsConnected(false);
    });

    // Listen for real-time updates
    socketRef.current.on('todo:created', (newTodo) => {
      setTodos(prev => [...prev, newTodo]);
    });

    socketRef.current.on('todo:updated', (updatedTodo) => {
      setTodos(prev => prev.map(todo => 
        todo.id === updatedTodo.id ? updatedTodo : todo
      ));
    });

    socketRef.current.on('todo:deleted', ({ id }) => {
      setTodos(prev => prev.filter(todo => todo.id !== id));
    });

    socketRef.current.on('todo:toggled', (toggledTodo) => {
      setTodos(prev => prev.map(todo => 
        todo.id === toggledTodo.id ? toggledTodo : todo
      ));
    });

    // Load initial todos
    fetchTodos();

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/todos');
      setTodos(response.data.data);
    } catch (err) {
      setError('Failed to load todos');
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  };

  const createTodo = async (text) => {
    try {
      const response = await axios.post('/api/todos', { text });
      const newTodo = response.data.data;
      
      // Emit socket event for real-time sync
      socketRef.current.emit('todo:create', newTodo);
      
      return newTodo;
    } catch (err) {
      setError('Failed to create todo');
      console.error('Error creating todo:', err);
      throw err;
    }
  };

  const updateTodo = async (id, text) => {
    try {
      const response = await axios.put(`/api/todos/${id}`, { text });
      const updatedTodo = response.data.data;
      
      // Emit socket event for real-time sync
      socketRef.current.emit('todo:update', updatedTodo);
      
      return updatedTodo;
    } catch (err) {
      setError('Failed to update todo');
      console.error('Error updating todo:', err);
      throw err;
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`/api/todos/${id}`);
      
      // Emit socket event for real-time sync
      socketRef.current.emit('todo:delete', id);
    } catch (err) {
      setError('Failed to delete todo');
      console.error('Error deleting todo:', err);
      throw err;
    }
  };

  const toggleTodo = async (id) => {
    try {
      const response = await axios.patch(`/api/todos/${id}/toggle`);
      const toggledTodo = response.data.data;
      
      // Emit socket event for real-time sync
      socketRef.current.emit('todo:toggle', toggledTodo);
      
      return toggledTodo;
    } catch (err) {
      setError('Failed to toggle todo');
      console.error('Error toggling todo:', err);
      throw err;
    }
  };

  const handleEdit = (todo) => {
    setEditingTodo(todo);
  };

  const handleEditSave = async (id, text) => {
    try {
      await updateTodo(id, text);
      setEditingTodo(null);
    } catch (err) {
      // Error already handled in updateTodo
    }
  };

  const handleEditCancel = () => {
    setEditingTodo(null);
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  if (loading) {
    return (
      <div className="loading-container">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="loading-spinner"
        />
        <p>Loading your todos...</p>
      </div>
    );
  }

  return (
    <div className="todo-page">
      <div className="todo-header">
        <Link to="/" className="back-button">
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </Link>
        
        <div className="header-info">
          <h1 className="page-title">Real-Time Todo App</h1>
          <div className="connection-status">
            {isConnected ? (
              <Wifi className="w-4 h-4 text-green-500" />
            ) : (
              <WifiOff className="w-4 h-4 text-red-500" />
            )}
            <span className="status-text">
              {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>

        <div className="stats">
          <div className="stat-item">
            <Users className="w-4 h-4" />
            <span>{onlineUsers} online</span>
          </div>
          <div className="stat-item">
            <span>{completedCount}/{totalCount} completed</span>
          </div>
        </div>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="error-message"
        >
          {error}
        </motion.div>
      )}

      <TodoForm onSubmit={createTodo} />

      <div className="todos-container">
        <AnimatePresence>
          {todos.map((todo) => (
            <motion.div
              key={todo.id}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.3 }}
            >
              <TodoItem
                todo={todo}
                isEditing={editingTodo?.id === todo.id}
                onToggle={toggleTodo}
                onEdit={handleEdit}
                onEditSave={handleEditSave}
                onEditCancel={handleEditCancel}
                onDelete={deleteTodo}
              />
            </motion.div>
          ))}
        </AnimatePresence>

        {todos.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="empty-state"
          >
            <p>No todos yet. Create your first one above!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default TodoPage;
