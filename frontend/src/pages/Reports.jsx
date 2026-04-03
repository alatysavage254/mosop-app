import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, TrendingUp, Users, UtensilsCrossed } from 'lucide-react';
import apiService from '../services/api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import toast from 'react-hot-toast';

function Reports() {
  const [stats, setStats] = useState({
    mealStats: [],
    totalMeals: 0,
    totalStudents: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const mealStats = await apiService.getMealStatistics();
      const dashStats = await apiService.getDashboardStats();
      
      // Combine both stats
      setStats({
        mealStats: Array.isArray(mealStats) ? mealStats : [],
        totalMeals: dashStats?.totalMeals || 0,
        totalStudents: dashStats?.totalStudents || 0,
      });
    } catch (error) {
      console.error('Reports fetch error:', error);
      toast.error('Failed to load reports');
      setStats({
        mealStats: [],
        totalMeals: 0,
        totalStudents: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  // Sample data for charts
  const monthlyData = [
    { month: 'Jan', meals: 450, students: 120 },
    { month: 'Feb', meals: 520, students: 125 },
    { month: 'Mar', meals: 480, students: 122 },
    { month: 'Apr', meals: 550, students: 130 },
    { month: 'May', meals: 600, students: 135 },
    { month: 'Jun', meals: 580, students: 132 },
  ];

  const mealTypeData = [
    { type: 'Breakfast', count: 350 },
    { type: 'Lunch', count: 450 },
    { type: 'Dinner', count: 200 },
  ];

  const handleExport = () => {
    try {
      // Prepare CSV data
      const csvData = [
        ['MOSOP Institution Feeding Program - Report'],
        ['Generated on:', new Date().toLocaleString()],
        [''],
        ['Summary Statistics'],
        ['Total Meals Served', stats?.totalMeals || 0],
        ['Active Students', stats?.totalStudents || 0],
        ['Average Attendance Rate', '92%'],
        [''],
        ['Monthly Trends'],
        ['Month', 'Meals', 'Students'],
        ...monthlyData.map(row => [row.month, row.meals, row.students]),
        [''],
        ['Meal Type Distribution'],
        ['Type', 'Count'],
        ...mealTypeData.map(row => [row.type, row.count]),
        [''],
        ['Detailed Statistics'],
        ['Breakfast Served', '350'],
        ['Lunch Served', '450'],
        ['Dinner Served', '200'],
        ['Total Cost', 'KES 45,000'],
      ];

      // Convert to CSV string
      const csvContent = csvData.map(row => row.join(',')).join('\n');
      
      // Create blob and download
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      
      link.setAttribute('href', url);
      link.setAttribute('download', `MOSOP_Report_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success('Report exported successfully');
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export report');
    }
  };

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
          <h1 className="text-3xl font-bold text-dark-50 mb-2">Reports & Analytics</h1>
          <p className="text-dark-400">View program performance and insights</p>
        </div>
        <Button
          icon={<Download className="w-5 h-5" />}
          onClick={handleExport}
          variant="secondary"
        >
          Export Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-dark-400 text-sm font-medium mb-1">Total Meals Served</p>
              <h3 className="text-3xl font-bold text-dark-50">{stats?.totalMeals || 0}</h3>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-sm font-medium text-green-500">+15% this month</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700">
              <UtensilsCrossed className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-dark-400 text-sm font-medium mb-1">Active Students</p>
              <h3 className="text-3xl font-bold text-dark-50">{stats?.totalStudents || 0}</h3>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-sm font-medium text-green-500">+8% this month</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-600 to-cyan-700">
              <Users className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-dark-400 text-sm font-medium mb-1">Avg Attendance Rate</p>
              <h3 className="text-3xl font-bold text-dark-50">92%</h3>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-sm font-medium text-green-500">+3% this month</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-br from-green-600 to-green-700">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trends */}
        <Card>
          <h3 className="text-lg font-semibold text-dark-50 mb-4">Monthly Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="meals" stroke="#8b5cf6" strokeWidth={2} name="Meals Served" />
              <Line type="monotone" dataKey="students" stroke="#06b6d4" strokeWidth={2} name="Students" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Meal Type Distribution */}
        <Card>
          <h3 className="text-lg font-semibold text-dark-50 mb-4">Meal Type Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mealTypeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="type" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="count" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Detailed Stats */}
      <Card>
        <h3 className="text-lg font-semibold text-dark-50 mb-4">Detailed Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-4 glass-hover rounded-lg">
            <p className="text-dark-400 text-sm mb-1">Breakfast Served</p>
            <p className="text-2xl font-bold text-dark-50">350</p>
          </div>
          <div className="p-4 glass-hover rounded-lg">
            <p className="text-dark-400 text-sm mb-1">Lunch Served</p>
            <p className="text-2xl font-bold text-dark-50">450</p>
          </div>
          <div className="p-4 glass-hover rounded-lg">
            <p className="text-dark-400 text-sm mb-1">Dinner Served</p>
            <p className="text-2xl font-bold text-dark-50">200</p>
          </div>
          <div className="p-4 glass-hover rounded-lg">
            <p className="text-dark-400 text-sm mb-1">Total Cost</p>
            <p className="text-2xl font-bold text-dark-50">KES 45,000</p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

export default Reports;
