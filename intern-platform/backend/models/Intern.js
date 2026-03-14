const mongoose = require('mongoose');

const InternSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, 'Name is required'], 
    trim: true 
  },
  email: { 
    type: String, 
    required: [true, 'Email is required'], 
    unique: true, 
    lowercase: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please add a valid email']
  },
  phone: { type: String },
  college: { 
    type: String, 
    required: [true, 'College is required'] 
  },
  department: { 
    type: String, 
    required: [true, 'Department is required'],
    enum: ['Engineering', 'Design', 'Marketing', 'Finance', 'HR', 'Sales', 'Operations'] 
  },
  role: { 
    type: String, 
    required: [true, 'Role is required'] 
  },
  mentor: { type: String },
  startDate: { 
    type: Date, 
    required: [true, 'Start date is required'] 
  },
  endDate: { 
    type: Date, 
    required: [true, 'End date is required'] 
  },
  status: { 
    type: String, 
    enum: ['Active', 'Completed', 'Terminated'],
    default: 'Active' 
  },
  tasksAssigned: { 
    type: Number, 
    default: 0, 
    min: 0 
  },
  tasksCompleted: { 
    type: Number, 
    default: 0, 
    min: 0 
  },
  performanceScore: { 
    type: Number, 
    default: 0, 
    min: 0, 
    max: 100 
  },
  skills: [{ type: String }],
  notes: { type: String },
  avatar: { type: String }, // stores hex color or initials style
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Computed virtual: taskCompletionRate
InternSchema.virtual('taskCompletionRate').get(function() {
  if (this.tasksAssigned === 0) return 0;
  return Math.round((this.tasksCompleted / this.tasksAssigned) * 100);
});

module.exports = mongoose.model('Intern', InternSchema);
