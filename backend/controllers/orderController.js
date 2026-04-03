import Order from '../models/Order.js';
import Supplier from '../models/Supplier.js';

// Get all orders (with role-based filtering)
export const getAllOrders = async (req, res, next) => {
  try {
    let query = {};
    
    // Supplier users can only see their orders
    if (req.user.role === 'supplier') {
      // Assuming supplier user has supplierId in their profile
      query.supplier = req.user.supplierId;
    }
    
    const orders = await Order.find(query).populate('supplier').sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// Get order by ID
export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate('supplier');
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    // Supplier users can only access their orders
    if (req.user.role === 'supplier' && order.supplier._id.toString() !== req.user.supplierId) {
      return res.status(403).json({ error: 'Forbidden: Access denied' });
    }
    
    res.json(order);
  } catch (error) {
    next(error);
  }
};

// Create order (admin only)
export const createOrder = async (req, res, next) => {
  try {
    const { supplier: supplierId, items, deliveryDate } = req.body;
    
    if (!supplierId || !items || !deliveryDate) {
      return res.status(400).json({ error: 'Supplier, items, and delivery date are required' });
    }
    
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'At least one item is required' });
    }
    
    // Validate supplier exists
    const supplier = await Supplier.findById(supplierId);
    if (!supplier) {
      return res.status(400).json({ error: 'Supplier not found' });
    }
    
    // Validate items
    for (const item of items) {
      if (!item.name || !item.quantity || !item.unit) {
        return res.status(400).json({ error: 'Each item must have name, quantity, and unit' });
      }
      if (item.quantity < 1) {
        return res.status(400).json({ error: 'Item quantity must be at least 1' });
      }
    }
    
    const order = await Order.create({
      supplier: supplierId,
      items,
      deliveryDate,
      status: 'pending'
    });
    
    const populatedOrder = await Order.findById(order._id).populate('supplier');
    res.status(201).json(populatedOrder);
  } catch (error) {
    next(error);
  }
};

// Update order (admin only)
export const updateOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    const { items, deliveryDate, status } = req.body;
    
    if (items) order.items = items;
    if (deliveryDate) order.deliveryDate = deliveryDate;
    if (status) order.status = status;
    
    await order.save();
    
    const updatedOrder = await Order.findById(order._id).populate('supplier');
    res.json(updatedOrder);
  } catch (error) {
    next(error);
  }
};

// Update order status (admin and supplier)
export const updateOrderStatus = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    // Supplier users can only update their orders
    if (req.user.role === 'supplier' && order.supplier.toString() !== req.user.supplierId) {
      return res.status(403).json({ error: 'Forbidden: Access denied' });
    }
    
    const { status } = req.body;
    
    if (!status || !['pending', 'delivered'].includes(status)) {
      return res.status(400).json({ error: 'Status must be either pending or delivered' });
    }
    
    order.status = status;
    await order.save();
    
    const updatedOrder = await Order.findById(order._id).populate('supplier');
    res.json(updatedOrder);
  } catch (error) {
    next(error);
  }
};

// Delete order (admin only)
export const deleteOrder = async (req, res, next) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    res.json({ message: 'Order deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// Get orders by supplier
export const getOrdersBySupplier = async (req, res, next) => {
  try {
    const supplier = await Supplier.findById(req.params.supplierId);
    
    if (!supplier) {
      return res.status(404).json({ error: 'Supplier not found' });
    }
    
    const orders = await Order.find({ supplier: req.params.supplierId })
      .populate('supplier')
      .sort({ createdAt: -1 });
    
    res.json(orders);
  } catch (error) {
    next(error);
  }
};
