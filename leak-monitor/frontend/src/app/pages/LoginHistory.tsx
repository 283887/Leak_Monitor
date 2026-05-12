import { motion } from 'motion/react';
import { History, MapPin, Monitor, CheckCircle, XCircle, Shield } from 'lucide-react';
import { mockLoginHistory } from '../../data/mockData';

export function LoginHistory() {
  const successfulLogins = mockLoginHistory.filter((l) => l.success).length;
  const failedLogins = mockLoginHistory.filter((l) => !l.success).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0a0a15] to-[#0a0a0f] p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-['Syne'] text-4xl font-bold tracking-tight">
          Login History
        </h1>
        <p className="mt-2 font-['DM_Sans'] text-white/60">
          Monitor and review all account access attempts
        </p>
      </motion.div>

      {/* Stats */}
      <div className="mb-8 grid grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-['DM_Sans'] text-sm text-white/60">Total Logins</p>
              <p className="mt-2 font-['Syne'] text-3xl font-bold">
                {mockLoginHistory.length}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20">
              <History className="h-6 w-6 text-blue-400" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-['DM_Sans'] text-sm text-white/60">Successful</p>
              <p className="mt-2 font-['Syne'] text-3xl font-bold text-green-400">
                {successfulLogins}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/20">
              <CheckCircle className="h-6 w-6 text-green-400" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-['DM_Sans'] text-sm text-white/60">Failed Attempts</p>
              <p className="mt-2 font-['Syne'] text-3xl font-bold text-red-400">
                {failedLogins}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/20">
              <XCircle className="h-6 w-6 text-red-400" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Login History Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl"
      >
        <div className="border-b border-white/10 p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-['Syne'] text-2xl font-bold">Access Log</h2>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-green-400" />
              <span className="font-['DM_Sans'] text-sm text-green-400">
                Account Secure
              </span>
            </div>
          </div>
        </div>

        <div className="divide-y divide-white/10">
          {mockLoginHistory.map((login, index) => (
            <motion.div
              key={login.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className={`p-6 transition-all hover:bg-white/5 ${
                !login.success ? 'bg-red-500/5' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  {/* Status Icon */}
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      login.success ? 'bg-green-500/20' : 'bg-red-500/20'
                    }`}
                  >
                    {login.success ? (
                      <CheckCircle className="h-6 w-6 text-green-400" />
                    ) : (
                      <XCircle className="h-6 w-6 text-red-400" />
                    )}
                  </div>

                  {/* Details */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-4">
                      <p className="font-['JetBrains_Mono'] text-base font-medium">
                        {login.timestamp}
                      </p>
                      <span
                        className={`rounded-full px-3 py-1 font-['DM_Sans'] text-xs font-medium ${
                          login.success
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-red-500/20 text-red-400'
                        }`}
                      >
                        {login.success ? 'Successful' : 'Failed'}
                      </span>
                    </div>

                    <div className="flex items-center gap-6">
                      {/* Location */}
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-white/40" />
                        <span className="font-['DM_Sans'] text-sm text-white/60">
                          {login.location}
                        </span>
                      </div>

                      {/* Device */}
                      <div className="flex items-center gap-2">
                        <Monitor className="h-4 w-4 text-white/40" />
                        <span className="font-['DM_Sans'] text-sm text-white/60">
                          {login.device}
                        </span>
                      </div>

                      {/* IP */}
                      <div className="flex items-center gap-2">
                        <span className="font-['JetBrains_Mono'] text-xs text-white/40">
                          IP:
                        </span>
                        <span className="font-['JetBrains_Mono'] text-xs text-white/60">
                          {login.ipAddress}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                {!login.success && (
                  <div className="flex items-center gap-3">
                    <button className="rounded-xl border border-red-500/50 bg-red-500/10 px-4 py-2 font-['DM_Sans'] text-sm font-medium text-red-400 transition-all hover:bg-red-500/20">
                      Investigate
                    </button>
                  </div>
                )}
              </div>

              {!login.success && (
                <div className="ml-[72px] mt-4 rounded-xl border border-red-500/20 bg-red-500/10 p-4">
                  <div className="flex items-start gap-2">
                    <Shield className="mt-0.5 h-4 w-4 text-red-400" />
                    <div>
                      <p className="font-['DM_Sans'] text-sm font-medium text-red-400">
                        Suspicious Activity Detected
                      </p>
                      <p className="mt-1 font-['DM_Sans'] text-xs text-white/60">
                        This login attempt was blocked due to unusual location. If this was
                        you, please verify your identity.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Security Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-8 rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-500/10 to-purple-500/10 p-6 backdrop-blur-xl"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20">
            <Shield className="h-5 w-5 text-blue-400" />
          </div>
          <div>
            <h3 className="font-['Syne'] text-lg font-bold text-blue-400">
              Security Recommendation
            </h3>
            <p className="mt-2 font-['DM_Sans'] text-sm leading-relaxed text-white/70">
              Review your login history regularly to detect unauthorized access attempts.
              Enable two-factor authentication and set up email notifications for new
              login attempts from unrecognized devices or locations.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
