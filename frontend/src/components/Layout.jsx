import { Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

function Layout() {
  return (
    <div className="min-h-screen bg-dark-950 flex flex-col">
      <Sidebar />
      <div className="lg:ml-[280px] flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 p-6 pt-20 lg:pt-6">
          <Outlet />
        </main>
        <footer className="glass border-t border-white/10 py-4 px-6 mt-8">
          <p className="text-center text-dark-400 text-sm">
            © 2026 Made by Nesta 🔥 All rights reserved.
          </p>
        </footer>
      </div>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#1e293b',
            color: '#f1f5f9',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
            backdropFilter: 'blur(12px)',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#f1f5f9',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#f1f5f9',
            },
          },
        }}
      />
    </div>
  );
}

export default Layout;
