import { motion } from 'motion/react';
import { Shield, Mail, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { mockStats, mockBreaches, mockRecommendations } from '../../data/mockData';

export function Dashboard() {
  const stats = [
    {
      label: 'Monitored Emails',
      value: mockStats.totalEmails,
      icon: Mail,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      label: 'Verified Emails',
      value: mockStats.verifiedEmails,
      icon: CheckCircle,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
    },
    {
      label: 'Total Breaches',
      value: mockStats.totalBreaches,
      icon: AlertTriangle,
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-500/10',
    },
    {
      label: 'Critical Alerts',
      value: mockStats.criticalBreaches,
      icon: Shield,
      color: 'from-red-500 to-rose-600',
      bgColor: 'bg-red-500/10',
    },
  ];

  const recentBreaches = mockBreaches.slice(0, 3);
  const pendingRecommendations = mockRecommendations.filter((r) => !r.completed);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0f0a15] to-[#0a0a0f] p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-['Syne'] text-4xl font-bold tracking-tight">
          Security Dashboard
        </h1>
        <p className="mt-2 font-['DM_Sans'] text-white/60">
          Monitor your email security and data breach exposure
        </p>
        <div className="mt-4 flex items-center gap-2 font-['JetBrains_Mono'] text-sm text-white/40">
          <Clock className="h-4 w-4" />
          <span>Last scan: {mockStats.lastScan}</span>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="mb-8 grid grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl transition-all hover:border-white/20 hover:shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <div className={`mb-4 inline-flex rounded-xl ${stat.bgColor} p-3`}>
                  <Icon className={`h-6 w-6 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`} />
                </div>
                <div className={`font-['Syne'] text-4xl font-bold bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`}>
                  {stat.value}
                </div>
                <div className="mt-2 font-['DM_Sans'] text-sm text-white/60">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Recent Breaches */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl"
        >
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-['Syne'] text-2xl font-bold">Recent Breaches</h2>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/20">
              <AlertTriangle className="h-4 w-4 text-red-500" />
            </div>
          </div>

          <div className="space-y-4">
            {recentBreaches.map((breach, index) => (
              <motion.div
                key={breach.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="group rounded-xl border border-white/5 bg-white/5 p-4 transition-all hover:border-white/10 hover:bg-white/10"
              >
                <div className="mb-2 flex items-start justify-between">
                  <div>
                    <h3 className="font-['Syne'] text-lg font-semibold">{breach.service}</h3>
                    <p className="font-['JetBrains_Mono'] text-xs text-white/50">
                      {new Date(breach.breachDate).toLocaleDateString()}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 font-['DM_Sans'] text-xs font-medium ${
                      breach.severity === 'critical'
                        ? 'bg-red-500/20 text-red-400'
                        : breach.severity === 'high'
                        ? 'bg-orange-500/20 text-orange-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}
                  >
                    {breach.severity}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {breach.affectedData.slice(0, 3).map((data) => (
                    <span
                      key={data}
                      className="rounded-md bg-white/10 px-2 py-1 font-['JetBrains_Mono'] text-xs text-white/70"
                    >
                      {data}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <button className="mt-6 w-full rounded-xl bg-gradient-to-r from-red-500/20 to-orange-600/20 py-3 font-['DM_Sans'] text-sm font-medium text-white transition-all hover:from-red-500/30 hover:to-orange-600/30">
            View All Breaches
          </button>
        </motion.div>

        {/* Security Recommendations */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl"
        >
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-['Syne'] text-2xl font-bold">Action Required</h2>
            <div className="rounded-full bg-orange-500/20 px-3 py-1 font-['DM_Sans'] text-xs font-medium text-orange-400">
              {pendingRecommendations.length} pending
            </div>
          </div>

          <div className="space-y-3">
            {pendingRecommendations.slice(0, 4).map((rec, index) => (
              <motion.div
                key={rec.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="group rounded-xl border border-white/5 bg-white/5 p-4 transition-all hover:border-white/10 hover:bg-white/10"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`mt-0.5 h-2 w-2 rounded-full ${
                      rec.priority === 'high'
                        ? 'bg-red-500'
                        : rec.priority === 'medium'
                        ? 'bg-orange-500'
                        : 'bg-yellow-500'
                    }`}
                  />
                  <div className="flex-1">
                    <h3 className="font-['DM_Sans'] text-sm font-semibold">
                      {rec.title}
                    </h3>
                    <p className="mt-1 font-['DM_Sans'] text-xs text-white/60">
                      {rec.description}
                    </p>
                  </div>
                  <button className="opacity-0 transition-opacity group-hover:opacity-100">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <button className="mt-6 w-full rounded-xl bg-gradient-to-r from-orange-500/20 to-yellow-600/20 py-3 font-['DM_Sans'] text-sm font-medium text-white transition-all hover:from-orange-500/30 hover:to-yellow-600/30">
            View All Recommendations
          </button>
        </motion.div>
      </div>
    </div>
  );
}
