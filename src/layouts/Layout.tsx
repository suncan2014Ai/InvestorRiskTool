import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { BarChart3, Brain, LayoutGrid } from 'lucide-react';

const Layout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C084FC] to-[#7E22CE] font-bold text-xl">
                InvestRisk
              </span>
            </div>
            <nav className="flex space-x-4">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-purple-100 text-purple-700'
                      : 'text-gray-600 hover:bg-purple-50 hover:text-purple-700'
                  } flex items-center space-x-1`
                }
              >
                <LayoutGrid className="h-4 w-4" />
                <span>Snapshot</span>
              </NavLink>
              <NavLink
                to="/ai-rating"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-purple-100 text-purple-700'
                      : 'text-gray-600 hover:bg-purple-50 hover:text-purple-700'
                  } flex items-center space-x-1`
                }
              >
                <Brain className="h-4 w-4" />
                <span>AI Rating</span>
              </NavLink>
              <NavLink
                to="/trends"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-purple-100 text-purple-700'
                      : 'text-gray-600 hover:bg-purple-50 hover:text-purple-700'
                  } flex items-center space-x-1`
                }
              >
                <BarChart3 className="h-4 w-4" />
                <span>Trends</span>
              </NavLink>
            </nav>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
      <footer className="bg-white border-t border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-gray-500 text-center">
            © 2025 InvestRisk. Data updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;