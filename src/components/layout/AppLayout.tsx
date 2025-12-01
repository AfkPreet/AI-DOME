import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

interface Props {
  children: React.ReactNode;
}

const AppLayout = ({ children }: Props) => {
  const [showMobileNav, setShowMobileNav] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />
      <AnimatePresence>
        {showMobileNav && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="fixed inset-0 z-20 bg-white shadow-xl p-4 lg:hidden overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-lg font-semibold">AI-DOME</div>
              <button className="text-sm text-brand-accent" onClick={() => setShowMobileNav(false)}>
                Close
              </button>
            </div>
            <Sidebar />
          </motion.div>
        )}
      </AnimatePresence>
      <div className="lg:pl-64 flex flex-col min-h-screen">
        <Topbar onToggleSidebar={() => setShowMobileNav((prev) => !prev)} />
        <main className="flex-1 px-4 lg:px-8 py-6">{children}</main>
      </div>
    </div>
  );
};

export default AppLayout;
