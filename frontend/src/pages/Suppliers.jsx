import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Edit, Trash2, Store, Phone } from 'lucide-react';
import apiService from '../services/api';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Table from '../components/ui/Table';
import toast from 'react-hot-toast';

function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    itemsSupplied: '',
  });

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    try {
      const response = await apiService.getSuppliers();
      const data = response.data || response || [];
      setSuppliers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Suppliers fetch error:', error);
      toast.error('Failed to load suppliers');
      setSuppliers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...formData,
        itemsSupplied: formData.itemsSupplied.split(',').map(item => item.trim()),
      };

      if (editingSupplier) {
        await apiService.updateSupplier(editingSupplier._id, data);
        toast.success('Supplier updated successfully');
      } else {
        await apiService.createSupplier(data);
        toast.success('Supplier added successfully');
      }
      setShowModal(false);
      setFormData({ name: '', contact: '', itemsSupplied: '' });
      setEditingSupplier(null);
      fetchSuppliers();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Operation failed');
    }
  };

  const handleEdit = (supplier) => {
    setEditingSupplier(supplier);
    setFormData({
      name: supplier.name,
      contact: supplier.contact,
      itemsSupplied: supplier.itemsSupplied.join(', '),
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this supplier?')) {
      try {
        await apiService.deleteSupplier(id);
        toast.success('Supplier deleted successfully');
        fetchSuppliers();
      } catch (error) {
        toast.error('Failed to delete supplier');
      }
    }
  };

  const filteredSuppliers = suppliers.filter(supplier =>
    supplier.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    { header: 'Name', accessor: 'name' },
    { 
      header: 'Contact', 
      render: (row) => {
        // Handle both string and object contact formats
        if (typeof row.contact === 'string') {
          return row.contact;
        } else if (typeof row.contact === 'object' && row.contact) {
          return row.contact.phone || row.contact.email || row.contact.address || 'N/A';
        }
        return 'N/A';
      }
    },
    {
      header: 'Items Supplied',
      render: (row) => (
        <div className="flex flex-wrap gap-1">
          {row.itemsSupplied.slice(0, 3).map((item, index) => (
            <span key={index} className="px-2 py-1 rounded-full bg-primary-500/20 text-primary-300 text-xs">
              {item}
            </span>
          ))}
          {row.itemsSupplied.length > 3 && (
            <span className="px-2 py-1 rounded-full bg-dark-700 text-dark-300 text-xs">
              +{row.itemsSupplied.length - 3}
            </span>
          )}
        </div>
      ),
    },
    {
      header: 'Actions',
      render: (row) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleEdit(row)}
            className="p-2 glass-hover rounded-lg text-primary-400 hover:text-primary-300"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleDelete(row._id)}
            className="p-2 glass-hover rounded-lg text-red-400 hover:text-red-300"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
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
          <h1 className="text-3xl font-bold text-dark-50 mb-2">Suppliers</h1>
          <p className="text-dark-400">Manage food suppliers and vendors</p>
        </div>
        <Button
          icon={<Plus className="w-5 h-5" />}
          onClick={() => {
            setEditingSupplier(null);
            setFormData({ name: '', contact: '', itemsSupplied: '' });
            setShowModal(true);
          }}
        >
          Add Supplier
        </Button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
        <input
          type="text"
          placeholder="Search suppliers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input-field pl-12 w-full"
        />
      </div>

      {/* Suppliers Table */}
      <Table columns={columns} data={filteredSuppliers} />

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingSupplier(null);
          setFormData({ name: '', contact: '', itemsSupplied: '' });
        }}
        title={editingSupplier ? 'Edit Supplier' : 'Add New Supplier'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Supplier Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            icon={Store}
            required
          />
          <Input
            label="Contact Information"
            value={formData.contact}
            onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
            icon={Phone}
            placeholder="Phone or email"
            required
          />
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">
              Items Supplied <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.itemsSupplied}
              onChange={(e) => setFormData({ ...formData, itemsSupplied: e.target.value })}
              placeholder="e.g., Rice, Beans, Cooking Oil (comma separated)"
              className="input-field w-full min-h-[100px]"
              required
            />
            <p className="text-xs text-dark-400 mt-1">Separate items with commas</p>
          </div>
          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              {editingSupplier ? 'Update Supplier' : 'Add Supplier'}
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

export default Suppliers;
