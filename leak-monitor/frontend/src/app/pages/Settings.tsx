import { motion } from 'motion/react';
import { Bell, Lock, User, Mail, Shield, Globe } from 'lucide-react';

export function Settings() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0a0f15] to-[#0a0a0f] p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-['Syne'] text-4xl font-bold tracking-tight">Settings</h1>
        <p className="mt-2 font-['DM_Sans'] text-white/60">
          Manage your account preferences and security settings
        </p>
      </motion.div>

      <div className="grid grid-cols-2 gap-6">
        {/* Account Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20">
              <User className="h-5 w-5 text-blue-400" />
            </div>
            <h2 className="font-['Syne'] text-xl font-bold">Account Information</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-2 block font-['DM_Sans'] text-sm text-white/60">
                Full Name
              </label>
              <input
                type="text"
                defaultValue="John Doe"
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 font-['DM_Sans'] text-sm text-white focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div>
              <label className="mb-2 block font-['DM_Sans'] text-sm text-white/60">
                Primary Email
              </label>
              <input
                type="email"
                defaultValue="john.doe@email.com"
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 font-['JetBrains_Mono'] text-sm text-white focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div>
              <label className="mb-2 block font-['DM_Sans'] text-sm text-white/60">
                Subscription Plan
              </label>
              <div className="rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3">
                <p className="font-['DM_Sans'] text-sm font-medium text-green-400">
                  Premium Plan - Active
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Notification Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/20">
              <Bell className="h-5 w-5 text-purple-400" />
            </div>
            <h2 className="font-['Syne'] text-xl font-bold">Notifications</h2>
          </div>

          <div className="space-y-4">
            {[
              {
                label: 'Email Notifications',
                description: 'Receive alerts when new breaches are detected',
                checked: true,
              },
              {
                label: 'Login Alerts',
                description: 'Get notified of new login attempts',
                checked: true,
              },
              {
                label: 'Weekly Reports',
                description: 'Summary of monitored emails and findings',
                checked: false,
              },
              {
                label: 'Security Tips',
                description: 'Recommendations and security best practices',
                checked: true,
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <div className="flex-1">
                  <p className="font-['DM_Sans'] font-medium">{item.label}</p>
                  <p className="mt-1 font-['DM_Sans'] text-xs text-white/60">
                    {item.description}
                  </p>
                </div>
                <button
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    item.checked ? 'bg-blue-500' : 'bg-white/20'
                  }`}
                >
                  <div
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                      item.checked ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Security Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/20">
              <Lock className="h-5 w-5 text-red-400" />
            </div>
            <h2 className="font-['Syne'] text-xl font-bold">Security</h2>
          </div>

          <div className="space-y-4">
            <button className="w-full rounded-xl border border-white/10 bg-white/5 p-4 text-left transition-all hover:bg-white/10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-['DM_Sans'] font-medium">Change Password</p>
                  <p className="mt-1 font-['DM_Sans'] text-xs text-white/60">
                    Update your account password
                  </p>
                </div>
                <div className="rounded-lg bg-blue-500/20 px-3 py-1 font-['DM_Sans'] text-xs font-medium text-blue-400">
                  Update
                </div>
              </div>
            </button>

            <button className="w-full rounded-xl border border-white/10 bg-white/5 p-4 text-left transition-all hover:bg-white/10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-['DM_Sans'] font-medium">
                    Two-Factor Authentication
                  </p>
                  <p className="mt-1 font-['DM_Sans'] text-xs text-white/60">
                    Add an extra layer of security
                  </p>
                </div>
                <div className="rounded-lg bg-green-500/20 px-3 py-1 font-['DM_Sans'] text-xs font-medium text-green-400">
                  Enabled
                </div>
              </div>
            </button>

            <button className="w-full rounded-xl border border-white/10 bg-white/5 p-4 text-left transition-all hover:bg-white/10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-['DM_Sans'] font-medium">Active Sessions</p>
                  <p className="mt-1 font-['DM_Sans'] text-xs text-white/60">
                    Manage logged in devices
                  </p>
                </div>
                <div className="rounded-lg bg-white/10 px-3 py-1 font-['JetBrains_Mono'] text-xs font-medium text-white/70">
                  3 devices
                </div>
              </div>
            </button>
          </div>
        </motion.div>

        {/* Privacy Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/20">
              <Shield className="h-5 w-5 text-green-400" />
            </div>
            <h2 className="font-['Syne'] text-xl font-bold">Privacy & Data</h2>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-['DM_Sans'] font-medium">
                    Email Hashing
                  </p>
                  <p className="mt-1 font-['DM_Sans'] text-xs text-white/60">
                    Emails stored as secure hashes
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="font-['DM_Sans'] text-xs text-green-400">
                    Active
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-['DM_Sans'] font-medium">
                    Data Encryption
                  </p>
                  <p className="mt-1 font-['DM_Sans'] text-xs text-white/60">
                    End-to-end encryption enabled
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="font-['DM_Sans'] text-xs text-green-400">
                    Active
                  </span>
                </div>
              </div>
            </div>

            <button className="w-full rounded-xl border border-red-500/50 bg-red-500/10 p-4 text-left transition-all hover:bg-red-500/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-['DM_Sans'] font-medium text-red-400">
                    Delete Account
                  </p>
                  <p className="mt-1 font-['DM_Sans'] text-xs text-white/60">
                    Permanently remove your account and data
                  </p>
                </div>
              </div>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
