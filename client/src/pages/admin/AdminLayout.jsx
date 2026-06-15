import { Navigate, Outlet, NavLink, Link } from 'react-router-dom';
import { Zap, LayoutDashboard, FileText, MessageSquare, LogOut, ExternalLink } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import PageLoader from '../../components/PageLoader';

const PAGES = [
  { to: '/admin/edit/home', label: 'Home Page' },
  { to: '/admin/edit/about', label: 'About Page' },
  { to: '/admin/edit/services', label: 'Services Page' },
  { to: '/admin/edit/technology', label: 'Technology Page' },
  { to: '/admin/edit/contact', label: 'Contact Page' },
];

export default function AdminLayout() {
  const { user, loading, signOut } = useAuth();

  if (loading) return <PageLoader />;
  if (!user) return <Navigate to="/admin/login" replace />;

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-gray-300 flex flex-col shrink-0">
        <div className="h-16 flex items-center gap-2 px-6 border-b border-gray-800">
          <div className="w-7 h-7 bg-primary-600 rounded-lg flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-white">Admin CMS</span>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <p className="text-xs uppercase tracking-widest text-gray-500 px-3 mb-2 mt-2">Overview</p>
          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${isActive ? 'bg-primary-600 text-white' : 'hover:bg-gray-800'}`
            }
          >
            <LayoutDashboard className="w-4 h-4" /> Dashboard
          </NavLink>
          <NavLink
            to="/admin/messages"
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${isActive ? 'bg-primary-600 text-white' : 'hover:bg-gray-800'}`
            }
          >
            <MessageSquare className="w-4 h-4" /> Messages
          </NavLink>

          <p className="text-xs uppercase tracking-widest text-gray-500 px-3 mb-2 mt-4">Page Content</p>
          {PAGES.map(p => (
            <NavLink
              key={p.to}
              to={p.to}
              className={({ isActive }) =>
                `flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${isActive ? 'bg-primary-600 text-white' : 'hover:bg-gray-800'}`
              }
            >
              <FileText className="w-4 h-4" /> {p.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-800 space-y-2">
          <Link to="/" target="_blank" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-gray-800 transition-colors">
            <ExternalLink className="w-4 h-4" /> View Website
          </Link>
          <button onClick={signOut} className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-gray-800 transition-colors w-full text-left text-red-400">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
