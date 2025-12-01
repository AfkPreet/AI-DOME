import clsx from 'clsx';

interface Props {
  label: string;
  tone?: 'default' | 'success' | 'warning' | 'danger';
}

const toneMap: Record<NonNullable<Props['tone']>, string> = {
  default: 'bg-slate-100 text-slate-700 border border-slate-200',
  success: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
  warning: 'bg-amber-50 text-amber-700 border border-amber-100',
  danger: 'bg-rose-50 text-rose-700 border border-rose-100'
};

const TagPill = ({ label, tone = 'default' }: Props) => (
  <span className={clsx('inline-flex items-center rounded-full px-2 py-1 text-xs font-medium', toneMap[tone])}>{label}</span>
);

export default TagPill;
