import { useState } from 'react';
import axios from 'axios';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Separator } from '../ui/separator';
import { Badge } from '../ui/badge';
import { useToast } from "@/components/ui/use-toast"; // Zakładam że masz shadcn toast
import {
  User,
  Bell,
  Shield,
  Lock,
  Database,
  Mail,
  Key,
  Trash2,
  Download,
  AlertTriangle,
  Loader2
} from 'lucide-react';

interface SettingsTabProps {
  user: { email: string; id: string };
}

export function SettingsTab({ user }: SettingsTabProps) {
  const { toast } = useToast();
  const [activeSection, setActiveSection] = useState('account');
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  
  // Formularz zmiany hasła
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Stany preferencji (wartości początkowe)
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    breachAlerts: true,
    loginAlerts: false,
    weeklyReport: true,
  });

  const [security, setSecurity] = useState({
    twoFactor: false,
    sessionTimeout: '30',
  });

  const sections = [
    { id: 'account', label: 'Account Information', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'privacy', label: 'Privacy & Data', icon: Lock },
  ];

  const handlePasswordUpdate = async () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "New passwords do not match!"
      });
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

      toast({
        title: "Success",
        description: "Password updated successfully."
      });
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: "Verify your current password and try again."
      });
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
        {/* Settings Navigation */}
        <Card className="lg:col-span-1 h-fit shadow-sm">
          <CardContent className="p-4">
            <nav className="space-y-1">
              {sections.map((section) => {
                const Icon = section.icon;
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                    {section.label}
                  </button>
                );
              })}
            </nav>
          </CardContent>
        </Card>

        {/* Settings Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Account Information */}
          {activeSection === 'account' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <Card>
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>Your account identification details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" value={user.email} disabled className="bg-slate-50" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="user-id">User ID</Label>
                      <Input id="user-id" value={user.id} disabled className="bg-slate-50 font-mono text-xs" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100">
                      <Mail className="w-3 h-3 mr-1" /> Verified Account
                    </Badge>
                    <Badge variant="outline">Standard Tier</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Security Credentials</CardTitle>
                  <CardDescription>Update your password to keep your account secure</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="current-password">Current Password</Label>
                    <Input
                      id="current-password"
                      type="password"
                      value={passwordForm.currentPassword}
                      onChange={(e) => setPasswordForm({...passwordForm, currentPassword: e.target.value})}
                    />
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="new-password">New Password</Label>
                      <Input
                        id="new-password"
                        type="password"
                        value={passwordForm.newPassword}
                        onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">Confirm Password</Label>
                      <Input
                        id="confirm-password"
                        type="password"
                        value={passwordForm.confirmPassword}
                        onChange={(e) => setPasswordForm({...passwordForm, confirmPassword: e.target.value})}
                      />
                    </div>
                  </div>
                  <Button 
                    onClick={handlePasswordUpdate} 
                    disabled={isUpdatingPassword || !passwordForm.newPassword}
                  >
                    {isUpdatingPassword && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Update Password
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Notifications */}
          {activeSection === 'notifications' && (
            <Card className="animate-in fade-in duration-300">
              <CardHeader>
                <CardTitle>Communication Preferences</CardTitle>
                <CardDescription>Manage how we alert you about security events</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Critical Breach Alerts</Label>
                    <p className="text-sm text-slate-500">Immediate email when data leaks are found</p>
                  </div>
                  <Switch
                    checked={notifications.breachAlerts}
                    onCheckedChange={(v) => setNotifications({...notifications, breachAlerts: v})}
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Login Notifications</Label>
                    <p className="text-sm text-slate-500">Alert me of logins from new devices</p>
                  </div>
                  <Switch
                    checked={notifications.loginAlerts}
                    onCheckedChange={(v) => setNotifications({...notifications, loginAlerts: v})}
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Security & Danger Zone */}
          {activeSection === 'security' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <Card>
                <CardHeader>
                  <CardTitle>Two-Factor Authentication (2FA)</CardTitle>
                  <CardDescription>Secure your account with an extra verification step</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                        <Shield className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">Authenticator App</p>
                        <p className="text-xs text-slate-500 text-balance">Use Google Authenticator or Authy</p>
                      </div>
                    </div>
                    <Switch
                      checked={security.twoFactor}
                      onCheckedChange={(v) => setSecurity({...security, twoFactor: v})}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-red-100 dark:border-red-900/50">
                <CardHeader>
                  <CardTitle className="text-red-600 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" /> Danger Zone
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-red-100 dark:border-red-900 rounded-lg bg-red-50/30">
                    <div>
                      <p className="text-sm font-bold text-red-900 dark:text-red-400">Delete Account</p>
                      <p className="text-xs text-red-700">All data will be wiped permanently.</p>
                    </div>
                    <Button variant="destructive" size="sm">Erase All Data</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Privacy & Data */}
          {activeSection === 'privacy' && (
            <Card className="animate-in fade-in duration-300 shadow-sm">
              <CardHeader>
                <CardTitle>Your Data & Privacy</CardTitle>
                <CardDescription>Export or manage your stored information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-900 rounded-lg border">
                  <div className="p-3 bg-white dark:bg-slate-800 rounded-full shadow-sm">
                    <Download className="w-5 h-5 text-slate-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">Export Account Archive</p>
                    <p className="text-xs text-slate-500">Get a JSON file with all your activity logs.</p>
                  </div>
                  <Button variant="outline" size="sm">Download</Button>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-medium flex items-center gap-2">
                    <Database className="w-4 h-4" /> Data Retention Policy
                  </h4>
                  <ul className="text-xs text-slate-600 space-y-1 list-disc ml-5">
                    <li>Login logs: 90 days</li>
                    <li>Security incident reports: 2 years</li>
                    <li>Monitoring history: Until account closure</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
}
