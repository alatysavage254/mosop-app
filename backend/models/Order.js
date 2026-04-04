import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  supplier: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Supplier'
  },
  items: [{
    type: String
  }],
  status: {
    type: String,
    enum: ['pending', 'delivered'],
    default: 'pending'
  },
  deliveryDate: {
    type: Date
  }
}, { timestamps: true });

// Index for performance
orderSchema.index({ supplier: 1 });

export default mongoose.model('Order', orderSchema);
