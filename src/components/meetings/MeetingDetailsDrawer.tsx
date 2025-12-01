import { Meeting } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  meeting: Meeting | null;
  onClose: () => void;
}

const MeetingDetailsDrawer = ({ meeting, onClose }: Props) => {
  return (
    <AnimatePresence>
      {meeting && (
        <motion.div
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-sm flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 200, damping: 24 }}
            className="h-full w-full max-w-md bg-white p-6 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-slate-900">{meeting.title}</h3>
              <button className="text-sm text-brand-accent" onClick={onClose}>
                Close
              </button>
            </div>
            <p className="text-sm text-slate-500">{new Date(meeting.datetime).toLocaleString()}</p>
            <p className="text-sm text-slate-600 mt-2">Host: {meeting.host}</p>
            {meeting.agenda && <p className="text-sm text-slate-700 mt-4">Agenda: {meeting.agenda}</p>}
            {meeting.summary && <p className="text-sm text-slate-700 mt-2">Summary: {meeting.summary}</p>}
            {meeting.resources && (
              <div className="mt-3 text-sm text-brand-accent">
                Resources: {meeting.resources.join(', ')}
              </div>
            )}
            <p className="text-xs text-slate-500 mt-4">TODO: Connect to calendar/meeting provider.</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MeetingDetailsDrawer;
