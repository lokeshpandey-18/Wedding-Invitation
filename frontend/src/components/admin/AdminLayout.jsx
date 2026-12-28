import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import GaneshaMotif from '../motifs/GaneshaMotif';
import {
  LayoutDashboard,
  Edit3,
  MessageSquareHeart,
  LogOut,
  ExternalLink,
  Menu,
  X
} from 'lucide-react';

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navLinks = [
    { to: '/admin', label: 'Wedding Overview', icon: LayoutDashboard, end: true },
    { to: '/admin/edit', label: 'Edit Wedding Details', icon: Edit3 },
    { to: '/admin/blessings', label: 'Online Blessings', icon: MessageSquareHeart },
  ];

  return (
    <div className="min-h-screen bg-ivory-cream flex flex-col md:flex-row">
      {/* Mobile Top Header */}
      <div className="md:hidden bg-maroon text-ivory px-4 py-3 flex items-center justify-between border-b border-gold/30">
        <div className="flex items-center gap-2">
          <GaneshaMotif className="w-8 h-8 text-gold" color="#C5A15B" />
          <span className="font-cinzel font-bold text-sm text-gold">Royal Wedding Admin</span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-1.5 text-gold hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`w-full md:w-64 bg-maroon-dark text-ivory flex-shrink-0 flex flex-col justify-between border-r border-gold/30 transition-all z-30 ${
          mobileMenuOpen ? 'block' : 'hidden md:flex'
        }`}
      >
        <div>
          <div className="p-6 text-center border-b border-gold/20">
            <GaneshaMotif className="w-16 h-16 mx-auto mb-2 text-gold" color="#C5A15B" />
            <h2 className="text-base font-cinzel font-bold text-gold tracking-wider">
              Royal Wedding
            </h2>
            <p className="text-[10px] font-poppins text-ivory/60 uppercase tracking-widest mt-0.5">
              Admin Console
            </p>
          </div>

          <nav className="p-4 space-y-1.5">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-cinzel font-semibold tracking-wider transition-all ${
                      isActive
                        ? 'bg-maroon text-gold border border-gold/50 shadow-md font-bold'
                        : 'text-ivory/80 hover:bg-maroon/50 hover:text-gold'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 text-gold" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-gold/20 space-y-3">
          <div className="px-3 py-2 rounded-xl bg-maroon/40 border border-gold/20">
            <p className="text-[11px] font-poppins text-gold font-medium truncate">
              {admin?.name || 'Administrator'}
            </p>
            <p className="text-[10px] font-poppins text-ivory/50 truncate">
              {admin?.email}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-cinzel text-red-200 hover:bg-red-900/40 hover:text-red-100 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        <header className="hidden md:flex items-center justify-between px-8 py-4 bg-white border-b border-gold/30">
          <div className="flex items-center gap-2 text-xs font-cinzel text-brown/70">
            <span>Royal Hindu Wedding Administration</span>
            <span>•</span>
            <span className="text-gold-antique font-semibold">Dedicated Wedding Portal</span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 text-xs font-cinzel font-semibold text-maroon hover:text-gold-antique transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open Live Wedding Card</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
