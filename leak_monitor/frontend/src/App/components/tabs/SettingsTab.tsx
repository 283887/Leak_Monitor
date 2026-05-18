import { useState } from 'react';
import axios from 'axios';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Separator } from '../ui/separator';
import { Badge } from '../ui/badge';
// Jeśli masz plik use-toast w ui, odkomentuj poniższe:
// import { useToast } from "../ui/use-toast"; 
import {
  User, Bell, Shield, Lock, Database, Mail, Key, Trash2, Download, AlertTriangle, Loader2
} from 'lucide-react';

interface SettingsTabProps {
  user: { email: string; id: string };
}

export function SettingsTab({ user }: SettingsTabProps) {
  // const { toast } = useToast(); // Odkomentuj jeśli używas/masz ten hook
  const [activeSection, setActiveSection] = useState('account');
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '', newPassword: '', confirmPassword: ''
  });

  const [notifications, setNotifications] = useState({
    emailAlerts: true, breachAlerts: true, loginAlerts: false, weeklyReport: true,
  });

  const [security, setSecurity] = useState({
    twoFactor: false, sessionTimeout: '30',
  });

  const sections = [
    { id: 'account', label: 'Account Information', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'privacy', label: 'Privacy & Data', icon: Lock },
  ];

  const handlePasswordUpdate = async () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    setIsUpdatingPassword(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:3000/auth/change-password', {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Password updated successfully");
    } catch (error) {
      alert("Update failed");
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Settings</h2>
        <p className="text-slate-600 dark:text-slate-400 mt-1">Manage your account and preferences</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <Card className="lg:col-span-1 h-fit">
          <CardContent className="p-4">
            <nav className="space-y-1">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeSection === section.id
                        ? 'bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {section.label}
                  </button>
                );
              })}
            </nav>
          </CardContent>
        </Card>

        <div className="lg:col-span-3 space-y-6">
          {activeSection === 'account' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input value={user.email} disabled />
                  </div>
                  <div className="space-y-2">
                    <Label>New Password</Label>
                    <Input type="password" onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})} />
                  </div>
                  <Button onClick={handlePasswordUpdate} disabled={isUpdatingPassword}>
                    {isUpdatingPassword && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Update Password
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
          {/* Reszta sekcji analogicznie... */}
        </div>
      </div>
    </div>
  );
}
