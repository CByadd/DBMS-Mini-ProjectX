import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Droplets, 
  History, 
  ClipboardList, 
  LogOut,
  Menu,
  X,
  User
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const adminLinks = [
    { to: '/admin/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { to: '/admin/stock', icon: <Droplets size={20} />, label: 'Inventory' },
    { to: '/admin/requests', icon: <ClipboardList size={20} />, label: 'Requests' },
  ];

  const donorLinks = [
    { to: '/donor/dashboard', icon: <LayoutDashboard size={20} />, label: 'Home' },
    { to: '/donor/history', icon: <History size={20} />, label: 'Activity' },
  ];

  const patientLinks = [
    { to: '/patient/dashboard', icon: <LayoutDashboard size={20} />, label: 'Home' },
    { to: '/patient/requests', icon: <ClipboardList size={20} />, label: 'Requests' },
  ];

  const links = user?.role === 'admin' ? adminLinks : user?.role === 'donor' ? donorLinks : patientLinks;

  const NavItems = () => (
    <nav className="space-y-1.5 px-3">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          onClick={() => setIsOpen(false)}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              isActive 
                ? 'bg-blue-50 text-blue-600 font-semibold' 
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
            }`
          }
        >
          {link.icon}
          <span>{link.label}</span>
        </NavLink>
      ))}
    </nav>
  );

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-100 flex items-center justify-between px-4 z-40">
        <div className="flex items-center gap-2 text-blue-600 font-bold">
          <Droplets className="fill-current" size={24} />
          <span>LifeSource</span>
        </div>
        <button onClick={() => setIsOpen(true)} className="p-2 text-slate-600">
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Content */}
      <div className={`
        fixed inset-y-0 left-0 w-72 bg-white border-r border-slate-100 flex flex-col z-50 transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-blue-600 font-bold text-xl">
            <Droplets className="fill-current" />
            <span>LifeSource</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="lg:hidden p-2 text-slate-400">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1">
          <NavItems />
        </div>

        <div className="p-4 border-t border-slate-50 space-y-4">
          <div className="bg-slate-50 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold uppercase shadow-lg shadow-blue-500/20">
              {user?.name?.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-slate-900 font-semibold truncate text-sm">{user?.name}</p>
              <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">{user?.role}</p>
            </div>
          </div>
          
          <button 
            onClick={logout}
            className="flex items-center gap-3 px-4 py-3 w-full text-slate-500 hover:text-rose-600 hover:bg-rose-50 hover:font-semibold rounded-xl transition-all duration-200"
          >
            <LogOut size={20} />
            <span className="text-sm">Log Out</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
