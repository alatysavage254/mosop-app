import mongoose from 'mongoose';

const mealSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  mealType: {
    type: String,
    enum: ['breakfast', 'lunch', 'dinner', 'snack'],
    required: true
  },
  served: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

// Compound index for performance
mealSchema.index({ student: 1, date: 1 });

export default mongoose.model('Meal', mealSchema);
