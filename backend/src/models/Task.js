const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    minlength: [1, 'Title cannot be empty'],
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [2000, 'Description cannot exceed 2000 characters'],
    default: ''
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'completed'],
    default: 'pending'
  },
  createdDate: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

taskSchema.index({ user: 1, title: 'text', description: 'text' });
taskSchema.index({ user: 1, status: 1 });
taskSchema.index({ user: 1, createdDate: -1 });

module.exports = mongoose.model('Task', taskSchema);
