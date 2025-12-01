import { motion } from 'framer-motion';
import { IdeaCardData } from '@/lib/types';
import TagPill from '../ui/TagPill';

interface Props {
  idea: IdeaCardData;
  onDragEnd?: (idea: IdeaCardData) => void;
}

const IdeaCard = ({ idea, onDragEnd }: Props) => (
  <motion.div
    layout
    drag
    onDragEnd={() => onDragEnd?.(idea)}
    className="cursor-grab rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
    whileHover={{ scale: 1.01 }}
    whileTap={{ scale: 0.99 }}
  >
    <div className="flex items-center justify-between">
      <p className="text-sm font-semibold text-slate-900">{idea.title}</p>
      <TagPill label={idea.tag} />
    </div>
    <p className="text-sm text-slate-600 mt-2">{idea.description}</p>
  </motion.div>
);

export default IdeaCard;
