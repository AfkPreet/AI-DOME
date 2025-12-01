import { Folder } from '@/lib/types';

interface Props {
  nodes: Folder[];
  activeId?: string;
  onSelect: (id: string) => void;
}

const FolderTree = ({ nodes, activeId, onSelect }: Props) => {
  return (
    <ul className="space-y-2">
      {nodes.map((folder) => (
        <li key={folder.id}>
          <button
            onClick={() => onSelect(folder.id)}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
              activeId === folder.id ? 'bg-slate-200 text-brand-primary' : 'hover:bg-slate-100 text-slate-700'
            }`}
          >
            {folder.name}
          </button>
          {folder.children && (
            <div className="ml-4 border-l border-slate-200 pl-3">
              <FolderTree nodes={folder.children} activeId={activeId} onSelect={onSelect} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
};

export default FolderTree;
