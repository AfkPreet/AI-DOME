interface Props {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

const SectionHeader = ({ title, description, action }: Props) => (
  <div className="flex items-center justify-between gap-4 mb-4">
    <div>
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      {description && <p className="text-sm text-slate-500">{description}</p>}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

export default SectionHeader;
