import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  supplier: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Supplier',
    required: true
  },
  items: [{
    name: {
      type: String,
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    unit: {
      type: String,
      required: true
    }
  }],
  status: {
    type: String,
    enum: ['pending', 'delivered'],
    default: 'pending'
  },
  deliveryDate: {
    type: Date,
    required: true
  }
}, { timestamps: true });

// Index for performance
orderSchema.index({ supplier: 1 });

// Validation: at least one item required
orderSchema.pre('save', function(next) {
  if (!this.items || this.items.length === 0) {
    next(new Error('Order must have at least one item'));
  }
  next();
});

export default mongoose.model('Order', orderSchema);
