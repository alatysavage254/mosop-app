import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Calendar, CheckCircle } from 'lucide-react';
import apiService from '../services/api';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Table from '../components/ui/Table';
import toast from 'react-hot-toast';

function Meals() {
  const [meals, setMeals] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    student: '',
    date: new Date().toISOString().split('T')[0],
    mealType: 'lunch',
    served: true,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [mealsRes, studentsRes] = await Promise.all([
        apiService.getMeals(),
        apiService.getStudents(),
      ]);
      setMeals(Array.isArray(mealsRes.data) ? mealsRes.data : []);
      setStudents(Array.isArray(studentsRes.data) ? studentsRes.data : []);
    } catch (error) {
      console.error('Meals fetch error:', error);
      toast.error('Failed to load data');
      setMeals([]);
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await apiService.createMeal(formData);
      toast.success('Meal recorded successfully');
      setShowModal(false);
      setFormData({
        student: '',
        date: new Date().toISOString().split('T')[0],
        mealType: 'lunch',
        served: true,
      });
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Operation failed');
    }
  };

  const filteredMeals = meals.filter(meal =>
    meal.student?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    {
      header: 'Student',
      render: (row) => row.student?.name || 'N/A',
    },
    {
      header: 'School',
      render: (row) => row.student?.school || 'N/A',
    },
    {
      header: 'Date',
      render: (row) => new Date(row.date).toLocaleDateString(),
    },
    {
      header: 'Meal Type',
      render: (row) => (
        <span className="px-3 py-1 rounded-full bg-primary-500/20 text-primary-300 text-sm font-medium capitalize">
          {row.mealType}
        </span>
      ),
    },
    {
      header: 'Status',
      render: (row) => (
        <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 w-fit ${
          row.served
            ? 'bg-green-500/20 text-green-300'
            : 'bg-yellow-500/20 text-yellow-300'
        }`}>
          {row.served && <CheckCircle className="w-4 h-4" />}
          {row.served ? 'Served' : 'Pending'}
        </span>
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
          <h1 className="text-3xl font-bold text-dark-50 mb-2">Meals Tracking</h1>
          <p className="text-dark-400">Record and monitor meal distribution</p>
        </div>
        <Button
          icon={<Plus className="w-5 h-5" />}
          onClick={() => setShowModal(true)}
        >
          Record Meal
        </Button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
        <input
          type="text"
          placeholder="Search by student name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input-field pl-12 w-full"
        />
      </div>

      {/* Meals Table */}
      <Table columns={columns} data={filteredMeals} />

      {/* Add Meal Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setFormData({
            student: '',
            date: new Date().toISOString().split('T')[0],
            mealType: 'lunch',
            served: true,
          });
        }}
        title="Record New Meal"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">
              Student <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.student}
              onChange={(e) => setFormData({ ...formData, student: e.target.value })}
              className="input-field w-full"
              required
            >
              <option value="">Select a student</option>
              {students.map((student) => (
                <option key={student._id} value={student._id}>
                  {student.name} - {student.school}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Date"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            icon={Calendar}
            required
          />

          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">
              Meal Type <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.mealType}
              onChange={(e) => setFormData({ ...formData, mealType: e.target.value })}
              className="input-field w-full"
            >
              <option value="breakfast">Breakfast</option>
              <option value="lunch">Lunch</option>
              <option value="dinner">Dinner</option>
            </select>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="served"
              checked={formData.served}
              onChange={(e) => setFormData({ ...formData, served: e.target.checked })}
              className="w-5 h-5 rounded border-dark-600 bg-dark-800 text-primary-600 focus:ring-primary-500"
            />
            <label htmlFor="served" className="text-dark-300">
              Mark as served (will increment attendance)
            </label>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              Record Meal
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

export default Meals;
