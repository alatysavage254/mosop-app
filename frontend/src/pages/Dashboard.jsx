import { useState, useEffect } from 'react';
import { Users, UtensilsCrossed, Store, TrendingUp } from 'lucide-react';
import apiService from '../services/api';
import toast from 'react-hot-toast';

function Dashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalMeals: 0,
    totalSuppliers: 0,
    totalOrders: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const data = await apiService.getDashboardStats();
      console.log('Dashboard stats response:', data);
      setStats({
        totalStudents: data?.totalStudents || 0,
        totalMeals: data?.totalMeals || 0,
        totalSuppliers: data?.totalSuppliers || 0,
        totalOrders: data?.pendingOrders || 0,
      });
    } catch (error) {
      console.error('Dashboard error:', error);
      toast.error('Failed to load dashboard stats');
      // Set default values on error
      setStats({
        totalStudents: 0,
        totalMeals: 0,
        totalSuppliers: 0,
        totalOrders: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Students */}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-xl p-6 hover:bg-slate-800/70 transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-400 text-sm font-medium mb-1">Total Students</p>
              <h3 className="text-3xl font-bold text-white">{stats.totalStudents}</h3>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-br from-purple-600 to-purple-700">
              <Users className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        {/* Meals Served */}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-xl p-6 hover:bg-slate-800/70 transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-400 text-sm font-medium mb-1">Meals Served</p>
              <h3 className="text-3xl font-bold text-white">{stats.totalMeals}</h3>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-br from-green-600 to-green-700">
              <UtensilsCrossed className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        {/* Active Suppliers */}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-xl p-6 hover:bg-slate-800/70 transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-400 text-sm font-medium mb-1">Active Suppliers</p>
              <h3 className="text-3xl font-bold text-white">{stats.totalSuppliers}</h3>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-600 to-cyan-700">
              <Store className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        {/* Pending Orders */}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-xl p-6 hover:bg-slate-800/70 transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-400 text-sm font-medium mb-1">Pending Orders</p>
              <h3 className="text-3xl font-bold text-white">{stats.totalOrders}</h3>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-br from-yellow-600 to-yellow-700">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 bg-slate-700/30 rounded-lg">
            <div className="p-2 rounded-lg bg-purple-500/10">
              <Users className="w-5 h-5 text-purple-400" />
            </div>
            <div className="flex-1">
              <p className="text-gray-200">New student registered</p>
              <p className="text-sm text-gray-400">5 minutes ago</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-slate-700/30 rounded-lg">
            <div className="p-2 rounded-lg bg-green-500/10">
              <UtensilsCrossed className="w-5 h-5 text-green-400" />
            </div>
            <div className="flex-1">
              <p className="text-gray-200">25 meals served for lunch</p>
              <p className="text-sm text-gray-400">1 hour ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
