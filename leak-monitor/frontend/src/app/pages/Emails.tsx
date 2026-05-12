import { motion } from 'motion/react';
import { Mail, Plus, CheckCircle, AlertCircle, Trash2, Shield } from 'lucide-react';
import { mockEmails } from '../../data/mockData';
import { useState } from 'react';

export function Emails() {
  const [emails, setEmails] = useState(mockEmails);
  const [newEmail, setNewEmail] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddEmail = () => {
    if (newEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
      const newEmailObj = {
        id: String(emails.length + 1),
        email: newEmail,
        verified: false,
        addedDate: new Date().toISOString().split('T')[0],
        breachCount: 0,
      };
      setEmails([...emails, newEmailObj]);
      setNewEmail('');
      setShowAddForm(false);
    }
  };

  const handleRemoveEmail = (id: string) => {
    setEmails(emails.filter((e) => e.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0a0f15] to-[#0a0a0f] p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-['Syne'] text-4xl font-bold tracking-tight">
              Email Management
            </h1>
            <p className="mt-2 font-['DM_Sans'] text-white/60">
              Add and manage email addresses for breach monitoring
            </p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-3 font-['DM_Sans'] text-sm font-medium text-white shadow-lg shadow-blue-500/30 transition-all hover:shadow-blue-500/50"
          >
            <Plus className="h-5 w-5" />
            Add Email
          </button>
        </div>
      </motion.div>

      {/* Add Email Form */}
      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8 rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 p-6 backdrop-blur-xl"
        >
          <h3 className="mb-4 font-['Syne'] text-xl font-bold">Add New Email</h3>
          <div className="flex gap-4">
            <input
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="email@example.com"
              className="flex-1 rounded-xl border border-white/10 bg-black/40 px-4 py-3 font-['JetBrains_Mono'] text-sm text-white placeholder:text-white/40 focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            <button
              onClick={handleAddEmail}
              className="rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-3 font-['DM_Sans'] text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-blue-500/50"
            >
              Add Email
            </button>
            <button
              onClick={() => {
                setShowAddForm(false);
                setNewEmail('');
              }}
              className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-['DM_Sans'] text-sm font-medium text-white transition-all hover:bg-white/10"
            >
              Cancel
            </button>
          </div>
          <p className="mt-3 font-['DM_Sans'] text-xs text-white/50">
            A verification email will be sent to confirm ownership
          </p>
        </motion.div>
      )}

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
              <p className="font-['DM_Sans'] text-sm text-white/60">Total Emails</p>
              <p className="mt-2 font-['Syne'] text-3xl font-bold">{emails.length}</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20">
              <Mail className="h-6 w-6 text-blue-400" />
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
              <p className="font-['DM_Sans'] text-sm text-white/60">Verified</p>
              <p className="mt-2 font-['Syne'] text-3xl font-bold">
                {emails.filter((e) => e.verified).length}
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
              <p className="font-['DM_Sans'] text-sm text-white/60">Total Breaches</p>
              <p className="mt-2 font-['Syne'] text-3xl font-bold">
                {emails.reduce((sum, e) => sum + e.breachCount, 0)}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/20">
              <Shield className="h-6 w-6 text-red-400" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Email List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl"
      >
        <div className="border-b border-white/10 p-6">
          <h2 className="font-['Syne'] text-2xl font-bold">Monitored Emails</h2>
        </div>

        <div className="divide-y divide-white/10">
          {emails.map((email, index) => (
            <motion.div
              key={email.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="group p-6 transition-all hover:bg-white/5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      email.verified ? 'bg-green-500/20' : 'bg-orange-500/20'
                    }`}
                  >
                    {email.verified ? (
                      <CheckCircle className="h-6 w-6 text-green-400" />
                    ) : (
                      <AlertCircle className="h-6 w-6 text-orange-400" />
                    )}
                  </div>
                  <div>
                    <p className="font-['JetBrains_Mono'] text-base font-medium">
                      {email.email}
                    </p>
                    <div className="mt-1 flex items-center gap-3">
                      <span
                        className={`rounded-full px-2.5 py-1 font-['DM_Sans'] text-xs font-medium ${
                          email.verified
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-orange-500/20 text-orange-400'
                        }`}
                      >
                        {email.verified ? 'Verified' : 'Pending Verification'}
                      </span>
                      <span className="font-['DM_Sans'] text-xs text-white/50">
                        Added {new Date(email.addedDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="font-['Syne'] text-2xl font-bold">
                      {email.breachCount}
                    </p>
                    <p className="font-['DM_Sans'] text-xs text-white/50">Breaches</p>
                  </div>

                  {!email.verified && (
                    <button className="rounded-xl bg-blue-500/20 px-4 py-2 font-['DM_Sans'] text-sm font-medium text-blue-400 transition-all hover:bg-blue-500/30">
                      Resend Verification
                    </button>
                  )}

                  <button
                    onClick={() => handleRemoveEmail(email.id)}
                    className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-white/60 opacity-0 transition-all hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-400 group-hover:opacity-100"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
