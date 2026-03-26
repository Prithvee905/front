import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Users, Search, HelpCircle, User, Bell } from 'lucide-react';

/**
 * Shared layout for all pages, providing navigation and global theme context.
 */
export const Layout = () => {
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-slate-50 flex-col md:flex-row">
      {/* Sidebar - Persistent on desktop, bottom navigation on mobile? Let's use left sidebar for premium feel */}
      <aside className="w-full md:w-64 bg-white border-r border-slate-200 p-6 flex-shrink-0">
        <div className="flex items-center gap-3 mb-10 px-2 tracking-tight">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <Users size={20} />
          </div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-purple-700">
            User Directory
          </h1>
        </div>

        <nav className="space-y-2">
          <SidebarLink icon={<Home size={20} />} label="Dashboard" to="/" active={location.pathname === '/'} />
          <SidebarLink icon={<Users size={20} />} label="Directory" to="/" active={location.pathname.startsWith('/user')} />
          <SidebarLink icon={<Search size={20} />} label="Lookups" to="/" />
          <div className="pt-4 mt-4 border-t border-slate-100">
            <SidebarLink icon={<Bell size={20} />} label="Activity" to="/" />
            <SidebarLink icon={<HelpCircle size={20} />} label="Support" to="/" />
          </div>
        </nav>

        <div className="mt-auto pt-10">
          <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100/50">
            <h4 className="text-sm font-semibold text-indigo-900 mb-1">Advanced Tools</h4>
            <p className="text-xs text-indigo-700/80 mb-3 leading-relaxed">Access full reports and bulk export features in the pro dashboard.</p>
            <button className="text-xs font-bold text-white bg-indigo-600 px-3 py-2 rounded-lg hover:bg-indigo-700 transition-colors w-full shadow-sm">
              View Analytics
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12 h-screen">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-sm font-medium text-slate-500 uppercase tracking-widest pl-1">Project Workspace</h2>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1 first-letter:capitalize">
              {location.pathname === '/' ? 'Dashboard Overview' : 'User Detailed Profile'}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell size={22} />
            </button>
            <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm flex items-center justify-center text-slate-600 overflow-hidden ring-2 ring-indigo-50">
               <User size={24} />
            </div>
          </div>
        </header>
        
        <Outlet />
      </main>
    </div>
  );
};

const SidebarLink = ({ icon, label, to, active }) => (
  <Link 
    to={to} 
    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      active 
        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100' 
        : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </Link>
);
