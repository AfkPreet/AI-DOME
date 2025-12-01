import { DocumentItem } from '@/lib/types';
import DataTable from '../ui/DataTable';

interface Props {
  documents: DocumentItem[];
}

const DocumentTable = ({ documents }: Props) => {
  return (
    <DataTable<DocumentItem>
      columns={[
        { key: 'name', header: 'Name' },
        { key: 'category', header: 'Category' },
        { key: 'lastUpdated', header: 'Last Updated' },
        {
          key: 'id',
          header: 'Actions',
          render: (_, row) => (
            <div className="flex gap-2 text-sm">
              <button className="text-brand-accent" onClick={() => console.log('Open', row.id)}>
                Open
              </button>
              <button className="text-slate-500" onClick={() => console.log('Download', row.id)}>
                Download
              </button>
            </div>
          )
        }
      ]}
      data={documents}
      emptyState="No documents in this folder"
    />
  );
};

export default DocumentTable;
