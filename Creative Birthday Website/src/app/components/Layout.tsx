import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, LogOut, Home, Image, Clock, MessageCircle, Gift, Sparkles, Menu, X, Calendar } from 'lucide-react';

interface LayoutProps {
  onLogout: () => void;
}

export function Layout({ onLogout }: LayoutProps) {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/gallery', label: 'Gallery', icon: Image },
    { path: '/timeline', label: 'History', icon: Clock },
    { path: '/messages', label: 'Letters', icon: MessageCircle },
    { path: '/special', label: 'Specials', icon: Gift },
  ];

  return (
    <div className="min-h-screen bg-[#ff7eb3] relative font-sans text-gray-800">
      {/* Header Container */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-[#ff5e95] to-[#ff3b6b] shadow-md"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <motion.div
                whileHover={{ rotate: 10, scale: 1.05 }}
                className="text-[#ff3b6b] bg-white p-2 rounded-full shadow-sm"
              >
                <Heart size={24} fill="currentColor" />
              </motion.div>
              <div className="flex flex-col">
                <h1 className="text-xl md:text-2xl font-bold text-white leading-tight">
                  Our Love Story
                </h1>
                <span className="text-[10px] md:text-xs text-white/90 font-medium">
                  <Calendar size={10} className="inline mr-1" /> Celebrating Forever Together
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-3">
              {navItems.map(({ path, label, icon: Icon }) => {
                const isActive = location.pathname === path;
                return (
                  <Link key={path} to={path}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${
                        isActive 
                          ? 'bg-white text-[#ff3b6b] shadow-sm' 
                          : 'bg-white/20 text-white hover:bg-white/30'
                      }`}
                    >
                      <Icon size={16} strokeWidth={isActive ? 2.5 : 2} />
                      <span>{label}</span>
                    </motion.div>
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onLogout}
                className="flex items-center gap-2 bg-white text-[#ff3b6b] px-5 py-2 rounded-full shadow-sm font-bold text-sm transition-colors duration-300 hover:bg-gray-50"
                title="Logout"
              >
                <LogOut size={16} strokeWidth={2.5} />
                <span className="hidden md:inline">Logout</span>
              </motion.button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden text-white p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-full left-0 w-full px-4 mt-2 lg:hidden"
            >
              <div className="glass-morphism rounded-[2.5rem] p-6 shadow-3xl border border-white/60 overflow-hidden relative">
                <div className="absolute -top-10 -right-10 opacity-[0.05] pointer-events-none">
                  <Heart size={200} />
                </div>

                <div className="grid gap-3 relative z-10">
                  {navItems.map(({ path, label, icon: Icon }) => {
                    const isActive = location.pathname === path;
                    return (
                      <Link key={path} to={path}>
                        <motion.div
                          whileTap={{ scale: 0.98 }}
                          className={`flex items-center gap-4 p-5 rounded-[1.5rem] transition-all duration-300 ${isActive
                            ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-xl'
                            : 'bg-white/50 text-gray-500 border border-gray-100 hover:bg-rose-50'
                            }`}
                        >
                          <Icon size={20} />
                          <span className="font-semibold text-sm uppercase tracking-[0.2em]">{label}</span>
                        </motion.div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Main content - Adjusted for fixed header height */}
      <main className="relative z-10 pb-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Persistence Decor */}
      <div className="fixed bottom-10 right-10 z-0 pointer-events-none hidden lg:block overflow-hidden">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="text-rose-200"
        >
          <Sparkles size={300} strokeWidth={0.5} />
        </motion.div>
      </div>
    </div>
  );
}
