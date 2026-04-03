import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  school: {
    type: String,
    required: true,
    trim: true
  },
  class: {
    type: String,
    required: true,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  attendance: {
    type: Number,
    default: 0,
    min: 0
  }
}, { timestamps: true });

// Index for performance
studentSchema.index({ school: 1 });

export default mongoose.model('Student', studentSchema);
