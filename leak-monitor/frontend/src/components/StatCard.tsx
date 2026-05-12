interface StatCardProps {
  title: string;
  value: string | number;
  icon: any;
  trend?: string;
  color: 'blue' | 'red' | 'green' | 'yellow';
}

export const StatCard = ({ title, value, icon: Icon, trend, color }: StatCardProps) => {
  const colors = {
    blue: 'border-blue-500 text-blue-500',
    red: 'border-red-500 text-red-500',
    green: 'border-green-500 text-green-500',
    yellow: 'border-yellow-500 text-yellow-500',
  };

  return (
    <div className={`bg-slate-900 p-6 rounded-xl border-l-4 ${colors[color]} shadow-md`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-slate-400 text-xs uppercase font-bold tracking-wider">{title}</p>
          <p className="text-3xl font-bold mt-1 text-white">{value}</p>
          {trend && <p className="text-xs mt-2 text-slate-500">{trend}</p>}
        </div>
        <div className={`p-2 rounded-lg bg-slate-800 ${colors[color]}`}>
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
};
