import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Calendar, Package } from 'lucide-react';
import apiService from '../services/api';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Table from '../components/ui/Table';
import toast from 'react-hot-toast';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    supplier: '',
    items: '',
    deliveryDate: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [ordersRes, suppliersRes] = await Promise.all([
        apiService.getOrders(),
        apiService.getSuppliers(),
      ]);
      setOrders(Array.isArray(ordersRes) ? ordersRes : []);
      setSuppliers(Array.isArray(suppliersRes) ? suppliersRes : []);
    } catch (error) {
      console.error('Orders fetch error:', error);
      toast.error('Failed to load data');
      setOrders([]);
      setSuppliers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const itemsArray = formData.items
        ? formData.items.split(',').map(item => item.trim()).filter(item => item)
        : [];
      
      const data = {
        supplier: formData.supplier || null,
        items: itemsArray,
        deliveryDate: formData.deliveryDate || null,
      };
      
      await apiService.createOrder(data);
      toast.success('Order created successfully');
      setShowModal(false);
      setFormData({ supplier: '', items: '', deliveryDate: '' });
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Operation failed');
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await apiService.updateOrderStatus(orderId, newStatus);
      toast.success('Order status updated');
      fetchData();
    } catch (error) {
      toast.error('Failed to update order');
    }
  };

  const filteredOrders = orders.filter(order =>
    order.supplier?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    {
      header: 'Supplier',
      render: (row) => row.supplier?.name || 'N/A',
    },
    {
      header: 'Items',
      render: (row) => (
        <div className="flex flex-wrap gap-1">
          {row.items.slice(0, 2).map((item, index) => (
            <span key={index} className="px-2 py-1 rounded-full bg-primary-500/20 text-primary-300 text-xs">
              {item}
            </span>
          ))}
          {row.items.length > 2 && (
            <span className="px-2 py-1 rounded-full bg-dark-700 text-dark-300 text-xs">
              +{row.items.length - 2}
            </span>
          )}
        </div>
      ),
    },
    {
      header: 'Delivery Date',
      render: (row) => new Date(row.deliveryDate).toLocaleDateString(),
    },
    {
      header: 'Status',
      render: (row) => (
        <select
          value={row.status}
          onChange={(e) => handleStatusUpdate(row._id, e.target.value)}
          className={`px-3 py-1 rounded-full text-sm font-medium border-0 cursor-pointer ${
            row.status === 'delivered'
              ? 'bg-green-500/20 text-green-300'
              : 'bg-yellow-500/20 text-yellow-300'
          }`}
        >
          <option value="pending">Pending</option>
          <option value="delivered">Delivered</option>
        </select>
      ),
    },
    {
      header: 'Created',
      render: (row) => new Date(row.createdAt).toLocaleDateString(),
    },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="glass rounded-xl p-6 h-96 skeleton"></div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark-50 mb-2">Procurement Orders</h1>
          <p className="text-dark-400">Manage food orders and deliveries</p>
        </div>
        <Button
          icon={<Plus className="w-5 h-5" />}
          onClick={() => setShowModal(true)}
        >
          Create Order
        </Button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
        <input
          type="text"
          placeholder="Search by supplier..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input-field pl-12 w-full"
        />
      </div>

      {/* Orders Table */}
      <Table columns={columns} data={filteredOrders} />

      {/* Create Order Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setFormData({ supplier: '', items: '', deliveryDate: '' });
        }}
        title="Create New Order"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">
              Supplier <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.supplier}
              onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
              className="input-field w-full"
            >
              <option value="">Select a supplier</option>
              {suppliers.map((supplier) => (
                <option key={supplier._id} value={supplier._id}>
                  {supplier.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">
              Items <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.items}
              onChange={(e) => setFormData({ ...formData, items: e.target.value })}
              placeholder="e.g., 50kg Rice, 30kg Beans, 10L Cooking Oil"
              className="input-field w-full min-h-[100px]"
            />
            <p className="text-xs text-dark-400 mt-1">Separate items with commas</p>
          </div>

          <Input
            label="Delivery Date"
            type="date"
            value={formData.deliveryDate}
            onChange={(e) => setFormData({ ...formData, deliveryDate: e.target.value })}
            icon={Calendar}
          />

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              Create Order
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setShowModal(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </motion.div>
  );
}

export default Orders;
