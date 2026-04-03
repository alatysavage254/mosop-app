import Supplier from '../models/Supplier.js';
import { validateEmail } from '../utils/validation.js';

// Get all suppliers
export const getAllSuppliers = async (req, res, next) => {
  try {
    const suppliers = await Supplier.find().sort({ createdAt: -1 });
    res.json(suppliers);
  } catch (error) {
    next(error);
  }
};

// Get supplier by ID
export const getSupplierById = async (req, res, next) => {
  try {
    const supplier = await Supplier.findById(req.params.id);
    
    if (!supplier) {
      return res.status(404).json({ error: 'Supplier not found' });
    }
    
    res.json(supplier);
  } catch (error) {
    next(error);
  }
};

// Create supplier (admin only)
export const createSupplier = async (req, res, next) => {
  try {
    const { name, contact, itemsSupplied } = req.body;
    
    if (!name || !contact?.phone || !contact?.email) {
      return res.status(400).json({ error: 'Name, phone, and email are required' });
    }
    
    if (!validateEmail(contact.email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }
    
    const supplier = await Supplier.create({
      name,
      contact,
      itemsSupplied: itemsSupplied || []
    });
    
    res.status(201).json(supplier);
  } catch (error) {
    next(error);
  }
};

// Update supplier
export const updateSupplier = async (req, res, next) => {
  try {
    const supplier = await Supplier.findById(req.params.id);
    
    if (!supplier) {
      return res.status(404).json({ error: 'Supplier not found' });
    }
    
    const { name, contact, itemsSupplied } = req.body;
    
    if (contact?.email && !validateEmail(contact.email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }
    
    if (name) supplier.name = name;
    if (contact) supplier.contact = { ...supplier.contact, ...contact };
    if (itemsSupplied) supplier.itemsSupplied = itemsSupplied;
    
    await supplier.save();
    res.json(supplier);
  } catch (error) {
    next(error);
  }
};

// Delete supplier (admin only)
export const deleteSupplier = async (req, res, next) => {
  try {
    const supplier = await Supplier.findByIdAndDelete(req.params.id);
    
    if (!supplier) {
      return res.status(404).json({ error: 'Supplier not found' });
    }
    
    res.json({ message: 'Supplier deleted successfully' });
  } catch (error) {
    next(error);
  }
};
