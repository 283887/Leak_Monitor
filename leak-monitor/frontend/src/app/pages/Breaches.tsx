import { motion } from 'motion/react';
import { AlertTriangle, Calendar, Database, Info, Shield } from 'lucide-react';
import { mockBreaches, mockRecommendations } from '../../data/mockData';
import { useState } from 'react';

export function Breaches() {
  const [selectedBreach, setSelectedBreach] = useState(mockBreaches[0]);

  const relatedRecommendations = mockRecommendations.filter((rec) =>
    rec.title.toLowerCase().includes(selectedBreach.service.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#15070a] to-[#0a0a0f] p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-['Syne'] text-4xl font-bold tracking-tight">
          Data Breach Database
        </h1>
        <p className="mt-2 font-['DM_Sans'] text-white/60">
          Detailed information about detected breaches affecting your emails
        </p>
      </motion.div>

      <div className="grid grid-cols-5 gap-6">
        {/* Breach List */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="col-span-2 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl"
        >
          <div className="border-b border-white/10 p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-['Syne'] text-xl font-bold">All Breaches</h2>
              <div className="rounded-full bg-red-500/20 px-3 py-1 font-['DM_Sans'] text-xs font-medium text-red-400">
                {mockBreaches.length} found
              </div>
            </div>
          </div>

          <div className="divide-y divide-white/10">
            {mockBreaches.map((breach, index) => (
              <motion.button
                key={breach.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                onClick={() => setSelectedBreach(breach)}
                className={`w-full p-5 text-left transition-all ${
                  selectedBreach.id === breach.id
                    ? 'bg-gradient-to-r from-red-500/20 to-orange-600/20 border-l-2 border-red-500'
                    : 'hover:bg-white/5'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-['Syne'] text-lg font-semibold">
                      {breach.service}
                    </h3>
                    <p className="mt-1 font-['JetBrains_Mono'] text-xs text-white/50">
                      {new Date(breach.breachDate).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {breach.affectedData.slice(0, 2).map((data) => (
                        <span
                          key={data}
                          className="rounded-md bg-white/10 px-2 py-0.5 font-['JetBrains_Mono'] text-xs text-white/70"
                        >
                          {data}
                        </span>
                      ))}
                      {breach.affectedData.length > 2 && (
                        <span className="rounded-md bg-white/10 px-2 py-0.5 font-['JetBrains_Mono'] text-xs text-white/70">
                          +{breach.affectedData.length - 2}
                        </span>
                      )}
                    </div>
                  </div>
                  <div
                    className={`rounded-full px-2.5 py-1 font-['DM_Sans'] text-xs font-medium ${
                      breach.severity === 'critical'
                        ? 'bg-red-500/20 text-red-400'
                        : breach.severity === 'high'
                        ? 'bg-orange-500/20 text-orange-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}
                  >
                    {breach.severity}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Breach Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-3 space-y-6"
        >
          {/* Main Details */}
          <div className="rounded-2xl border border-white/10 bg-black/40 p-8 backdrop-blur-xl">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      selectedBreach.severity === 'critical'
                        ? 'bg-red-500/20'
                        : selectedBreach.severity === 'high'
                        ? 'bg-orange-500/20'
                        : 'bg-yellow-500/20'
                    }`}
                  >
                    <Shield
                      className={`h-6 w-6 ${
                        selectedBreach.severity === 'critical'
                          ? 'text-red-400'
                          : selectedBreach.severity === 'high'
                          ? 'text-orange-400'
                          : 'text-yellow-400'
                      }`}
                    />
                  </div>
                  <div>
                    <h2 className="font-['Syne'] text-3xl font-bold">
                      {selectedBreach.service}
                    </h2>
                    <p className="mt-1 font-['DM_Sans'] text-sm text-white/60">
                      Data Breach Incident
                    </p>
                  </div>
                </div>
              </div>
              <div
                className={`rounded-full px-4 py-2 font-['DM_Sans'] text-sm font-medium ${
                  selectedBreach.severity === 'critical'
                    ? 'bg-red-500/20 text-red-400'
                    : selectedBreach.severity === 'high'
                    ? 'bg-orange-500/20 text-orange-400'
                    : 'bg-yellow-500/20 text-yellow-400'
                }`}
              >
                {selectedBreach.severity.toUpperCase()} RISK
              </div>
            </div>

            {/* Timeline */}
            <div className="mb-6 grid grid-cols-3 gap-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="mb-2 flex items-center gap-2 text-white/50">
                  <Calendar className="h-4 w-4" />
                  <span className="font-['DM_Sans'] text-xs">Breach Date</span>
                </div>
                <p className="font-['JetBrains_Mono'] text-sm font-medium">
                  {new Date(selectedBreach.breachDate).toLocaleDateString()}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="mb-2 flex items-center gap-2 text-white/50">
                  <AlertTriangle className="h-4 w-4" />
                  <span className="font-['DM_Sans'] text-xs">Discovered</span>
                </div>
                <p className="font-['JetBrains_Mono'] text-sm font-medium">
                  {new Date(selectedBreach.discoveryDate).toLocaleDateString()}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="mb-2 flex items-center gap-2 text-white/50">
                  <Database className="h-4 w-4" />
                  <span className="font-['DM_Sans'] text-xs">Source</span>
                </div>
                <p className="font-['DM_Sans'] text-sm font-medium">
                  {selectedBreach.source}
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6 rounded-xl border border-blue-500/20 bg-blue-500/10 p-4">
              <div className="mb-2 flex items-center gap-2">
                <Info className="h-4 w-4 text-blue-400" />
                <span className="font-['DM_Sans'] text-sm font-medium text-blue-400">
                  Incident Details
                </span>
              </div>
              <p className="font-['DM_Sans'] text-sm leading-relaxed text-white/80">
                {selectedBreach.description}
              </p>
            </div>

            {/* Affected Data */}
            <div>
              <h3 className="mb-3 font-['Syne'] text-lg font-semibold">
                Compromised Data Types
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedBreach.affectedData.map((data) => (
                  <span
                    key={data}
                    className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2 font-['JetBrains_Mono'] text-sm text-red-400"
                  >
                    {data}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Recommendations */}
          {relatedRecommendations.length > 0 && (
            <div className="rounded-2xl border border-white/10 bg-black/40 p-8 backdrop-blur-xl">
              <h3 className="mb-4 font-['Syne'] text-2xl font-bold">
                Security Recommendations
              </h3>
              <div className="space-y-3">
                {relatedRecommendations.map((rec) => (
                  <div
                    key={rec.id}
                    className="rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`mt-1 h-2 w-2 rounded-full ${
                          rec.priority === 'high'
                            ? 'bg-red-500'
                            : rec.priority === 'medium'
                            ? 'bg-orange-500'
                            : 'bg-yellow-500'
                        }`}
                      />
                      <div className="flex-1">
                        <h4 className="font-['DM_Sans'] font-semibold">{rec.title}</h4>
                        <p className="mt-1 font-['DM_Sans'] text-sm text-white/60">
                          {rec.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
