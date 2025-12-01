import IdeaBoard from '@/components/collab/IdeaBoard';
import SectionHeader from '@/components/ui/SectionHeader';
import { ideaCards } from '@/lib/dummyData';

const Collab = () => {
  return (
    <div className="space-y-6">
      <SectionHeader title="Collab Space" description="Whiteboard for ideas" />
      <IdeaBoard initialIdeas={ideaCards} />
    </div>
  );
};

export default Collab;
