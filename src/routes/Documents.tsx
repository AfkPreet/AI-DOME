import { useMemo, useState } from 'react';
import FolderTree from '@/components/documents/FolderTree';
import DocumentTable from '@/components/documents/DocumentTable';
import SectionHeader from '@/components/ui/SectionHeader';
import { documents, folders } from '@/lib/dummyData';
import { DocumentItem } from '@/lib/types';

const Documents = () => {
  const [verified, setVerified] = useState(false);
  const [pin, setPin] = useState('');
  const [activeFolder, setActiveFolder] = useState<string>('f-root');

  const filteredDocs = useMemo<DocumentItem[]>(() => documents.filter((doc) => doc.folderId === activeFolder), [activeFolder]);

  const handleVerify = () => {
    if (pin.trim() === '2468') {
      setVerified(true);
    } else {
      alert('Incorrect code. Try 2468 for now.');
    }
  };

  return (
    <div className="space-y-6">
      <SectionHeader title="Secure Repository" description="Board minutes and best practices" />
      {!verified && (
        <div className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 shadow-xl w-full max-w-md">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">2nd step verification</h3>
            <p className="text-sm text-slate-600 mb-4">Enter the shared PIN to unlock documents.</p>
            <input
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              type="password"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
            />
            <button
              className="mt-4 w-full rounded-lg bg-brand-accent text-white py-2 text-sm font-semibold"
              onClick={handleVerify}
            >
              Verify
            </button>
            <p className="text-xs text-slate-500 mt-2">TODO: Replace with real MFA or SSO step.</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-900 mb-2">Folders</p>
          <FolderTree nodes={folders} activeId={activeFolder} onSelect={setActiveFolder} />
        </div>
        <div className="lg:col-span-3">
          <DocumentTable documents={filteredDocs} />
        </div>
      </div>
    </div>
  );
};

export default Documents;
