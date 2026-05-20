import React from 'react';

interface ApprovalItem {
  name: string;
  role: string;
  status: 'Approved' | 'Pending' | 'Waiting' | 'Rejected';
  date?: string;
}

interface ApprovalChainProps {
  approvals: ApprovalItem[];
  title?: string;
}

const ApprovalChain: React.FC<ApprovalChainProps> = ({
  approvals,
  title = 'Approval Flow',
}) => {
  const getStatusConfig = (status: ApprovalItem['status']) => {
    switch (status) {
      case 'Approved':
        return {
          dot: 'bg-emerald-500 border-emerald-500',
          badge: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
          line: 'bg-emerald-500',
          icon: '✓',
        };

      case 'Pending':
        return {
          dot: 'bg-amber-500 border-amber-500',
          badge: 'bg-amber-50 text-amber-700 border border-amber-200',
          line: 'bg-slate-300',
          icon: '⏳',
        };

      case 'Rejected':
        return {
          dot: 'bg-rose-500 border-rose-500',
          badge: 'bg-rose-50 text-rose-700 border border-rose-200',
          line: 'bg-rose-500',
          icon: '✕',
        };

      default:
        return {
          dot: 'bg-white border-slate-300',
          badge: 'bg-slate-50 text-slate-500 border border-slate-200',
          line: 'bg-slate-300',
          icon: '',
        };
    }
  };

  return (
    <div className="w-full rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
      <h2 className="mb-10 text-2xl font-bold text-slate-800">{title}</h2>

      <div className="relative flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        {approvals.map((item, index) => {
          const config = getStatusConfig(item.status);

          return (
            <div
              key={index}
              className="relative flex flex-1 flex-col items-center text-center"
            >
              {index !== approvals.length - 1 && (
                <div className="absolute left-1/2 top-5 hidden h-1 w-full translate-x-1/2 md:block">
                  <div className="h-full w-full rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full ${
                        item.status === 'Approved'
                          ? 'w-full bg-emerald-500'
                          : item.status === 'Rejected'
                          ? 'w-full bg-rose-500'
                          : 'w-0'
                      }`}
                    />
                  </div>
                </div>
              )}

              <div
                className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-4 text-lg font-bold ${config.dot}`}
              >
                <span className="text-white">
                  {config.icon}
                </span>
              </div>

              <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm min-w-[180px]">
                <h3 className="text-base font-semibold text-slate-800">
                  {item.name}
                </h3>

                <p className="mt-1 text-sm text-slate-500">{item.role}</p>

                <div
                  className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${config.badge}`}
                >
                  {item.status}
                </div>

                <p className="mt-3 text-xs text-slate-400">
                  {item.date || 'No action yet'}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ApprovalChain;