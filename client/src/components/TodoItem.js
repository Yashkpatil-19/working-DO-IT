import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Edit3, Trash2, X, Save } from 'lucide-react';

const TodoItem = ({ 
  todo, 
  isEditing, 
  onToggle, 
  onEdit, 
  onEditSave, 
  onEditCancel, 
  onDelete 
}) => {
  const [editText, setEditText] = useState(todo.text);

  const handleToggle = async () => {
    try {
      await onToggle(todo.id);
    } catch (error) {
      console.error('Error toggling todo:', error);
    }
  };

  const handleEdit = () => {
    setEditText(todo.text);
    onEdit(todo);
  };

  const handleSave = async () => {
    if (editText.trim()) {
      try {
        await onEditSave(todo.id, editText);
      } catch (error) {
        console.error('Error saving todo:', error);
      }
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    onEditCancel();
  };

  const handleDelete = async () => {
    try {
      await onDelete(todo.id);
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <motion.div
      layout
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {isEditing ? (
        <div className="todo-edit">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyPress}
            className="edit-input"
            autoFocus
          />
          <div className="edit-actions">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleSave}
              className="save-button"
              disabled={!editText.trim()}
            >
              <Save className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleCancel}
              className="cancel-button"
            >
              <X className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      ) : (
        <>
          <div className="todo-content">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleToggle}
              className={`toggle-button ${todo.completed ? 'completed' : ''}`}
            >
              {todo.completed && <Check className="w-4 h-4" />}
            </motion.button>
            
            <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
              {todo.text}
            </span>
          </div>

          <div className="todo-actions">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleEdit}
              className="edit-button"
              title="Edit todo"
            >
              <Edit3 className="w-4 h-4" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleDelete}
              className="delete-button"
              title="Delete todo"
            >
              <Trash2 className="w-4 h-4" />
            </motion.button>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default TodoItem;
