import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, User, Settings, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const Navbar = () => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();
  
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const handleSettings = () => {
    toast('Settings page coming soon!', {
      icon: '⚙️',
    });
    setShowProfile(false);
  };

  const notifications = [
    { id: 1, text: 'New order from Fresh Foods Inc', time: '5 min ago', unread: true },
    { id: 2, text: '50 meals served today', time: '1 hour ago', unread: true },
    { id: 3, text: 'Weekly report is ready', time: '2 hours ago', unread: false },
  ];

  return (
    <nav className="glass border-b border-white/10 sticky top-0 z-20">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Search Bar */}
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
              <input
                type="text"
                placeholder="Search students, meals, orders..."
                className="input-field pl-12 w-full"
              />
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 glass-hover rounded-lg"
              >
                <Bell className="w-5 h-5 text-dark-300" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowNotifications(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-80 bg-slate-800/95 backdrop-blur-xl border border-slate-700 rounded-xl shadow-2xl overflow-hidden z-20"
                    >
                      <div className="p-4 border-b border-white/10">
                        <h3 className="font-semibold text-dark-50">Notifications</h3>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.map((notif) => (
                          <div
                            key={notif.id}
                            className={`p-4 border-b border-white/5 hover:bg-white/5 cursor-pointer transition-colors ${
                              notif.unread ? 'bg-primary-500/5' : ''
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex-1 min-w-0">
                                <p className="text-sm text-dark-200 leading-relaxed">{notif.text}</p>
                                <p className="text-xs text-dark-400 mt-1">{notif.time}</p>
                              </div>
                              {notif.unread && (
                                <div className="w-2 h-2 bg-primary-500 rounded-full mt-1 flex-shrink-0"></div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="p-3 border-t border-white/10 text-center">
                        <button className="text-sm text-primary-400 hover:text-primary-300">
                          View all notifications
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Profile */}
            <div className="relative">
              <button
                onClick={() => setShowProfile(!showProfile)}
                className="flex items-center gap-3 p-2 glass-hover rounded-lg"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-dark-50">{user.name || 'User'}</p>
                  <p className="text-xs text-dark-400 capitalize">{user.role || 'Role'}</p>
                </div>
              </button>

              <AnimatePresence>
                {showProfile && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowProfile(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-64 bg-slate-800/95 backdrop-blur-xl border border-slate-700 rounded-xl shadow-2xl overflow-hidden z-20"
                    >
                      <div className="p-4 border-b border-white/10">
                        <p className="font-semibold text-dark-50">{user.name}</p>
                        <p className="text-sm text-dark-400">{user.email}</p>
                      </div>
                      <div className="p-2">
                        <button 
                          onClick={handleSettings}
                          className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-white/5 text-dark-200"
                        >
                          <Settings className="w-4 h-4" />
                          <span className="text-sm">Settings</span>
                        </button>
                        <button 
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-red-500/10 text-red-400"
                        >
                          <LogOut className="w-4 h-4" />
                          <span className="text-sm">Logout</span>
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
