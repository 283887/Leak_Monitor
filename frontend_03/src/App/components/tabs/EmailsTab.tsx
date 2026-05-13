import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Alert, AlertDescription } from '../ui/alert';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';
import {
  Mail,
  Plus,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Trash2,
  Send,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { mockUserEmails, mockBreaches } from '../../data/mockData';

export function EmailsTab() {
  const [emails, setEmails] = useState(mockUserEmails);
  const [newEmail, setNewEmail] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [expandedEmail, setExpandedEmail] = useState<string | null>(null);

  const handleAddEmail = () => {
    if (newEmail && !emails.find(e => e.email === newEmail)) {
      setEmails([
        ...emails,
        {
          id: String(emails.length + 1),
          email: newEmail,
          is_verified: false,
          created_at: new Date().toISOString(),
          breaches: []
        }
      ]);
      setNewEmail('');
      setIsDialogOpen(false);
    }
  };

  const handleRemoveEmail = (id: string) => {
    setEmails(emails.filter(e => e.id !== id));
  };

  const handleVerifyEmail = (id: string) => {
    setEmails(emails.map(e =>
      e.id === id ? { ...e, is_verified: true } : e
    ));
  };

  const totalEmails = emails.length;
  const verifiedEmails = emails.filter(e => e.is_verified).length;
  const totalBreaches = emails.reduce((acc, email) => acc + email.breaches.length, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Email Management</h2>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Add and monitor your email addresses</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Email
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Email Address</DialogTitle>
              <DialogDescription>
                The address will be added to monitoring after verification
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="new-email">Email Address</Label>
                <Input
                  id="new-email"
                  type="email"
                  placeholder="new@email.com"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                />
              </div>
              <Alert>
                <Send className="h-4 w-4" />
                <AlertDescription>
                  A verification link will be sent to this address
                </AlertDescription>
              </Alert>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddEmail}>
                  Add and Send Verification
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-slate-600 dark:text-slate-400">Total Emails</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 dark:text-white">{totalEmails}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-slate-600 dark:text-slate-400">Verified Emails</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600 dark:text-green-500">{verifiedEmails}</div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              {totalEmails - verifiedEmails} pending verification
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-slate-600 dark:text-slate-400">Total Breaches</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600 dark:text-red-500">{totalBreaches}</div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Across all monitored emails
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Email List */}
      <div className="space-y-3">
        {emails.map(email => {
          const emailBreaches = email.breaches
            .map(id => mockBreaches.find(b => b.id === id))
            .filter(Boolean);
          const isExpanded = expandedEmail === email.id;

          return (
            <Card key={email.id} className="dark:bg-slate-900">
              <Collapsible
                open={isExpanded}
                onOpenChange={() => setExpandedEmail(isExpanded ? null : email.id)}
              >
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <CollapsibleTrigger asChild>
                        <Button variant="ghost" size="sm" className="p-0 h-auto">
                          {isExpanded ? (
                            <ChevronDown className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                          ) : (
                            <ChevronRight className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                          )}
                        </Button>
                      </CollapsibleTrigger>

                      <Mail className={`w-5 h-5 ${
                        email.breaches.length > 0
                          ? 'text-red-600 dark:text-red-500'
                          : 'text-green-600 dark:text-green-500'
                      }`} />

                      <div className="flex-1">
                        <p className="font-medium text-slate-900 dark:text-white">{email.email}</p>
                        <div className="flex items-center gap-2 mt-1">
                          {email.is_verified ? (
                            <Badge variant="secondary" className="text-xs">
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              Verified
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-xs">
                              <XCircle className="w-3 h-3 mr-1" />
                              Not Verified
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        {email.breaches.length > 0 ? (
                          <div className="text-2xl font-bold text-red-600 dark:text-red-500">
                            {email.breaches.length}
                          </div>
                        ) : (
                          <div className="text-2xl font-bold text-green-600 dark:text-green-500">
                            0
                          </div>
                        )}
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {email.breaches.length === 1 ? 'breach' : 'breaches'}
                        </p>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveEmail(email.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <CollapsibleContent className="mt-4">
                    <div className="space-y-4 pl-9">
                      {!email.is_verified && (
                        <Alert>
                          <AlertTriangle className="h-4 w-4" />
                          <AlertDescription className="flex items-center justify-between">
                            <span>This address requires verification</span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleVerifyEmail(email.id)}
                            >
                              Verify Now
                            </Button>
                          </AlertDescription>
                        </Alert>
                      )}

                      {email.breaches.length > 0 ? (
                        <div className="space-y-3">
                          <p className="text-sm font-medium text-slate-900 dark:text-white">
                            Found in the following breaches:
                          </p>
                          <div className="space-y-2">
                            {emailBreaches.map(breach => (
                              <div
                                key={breach!.id}
                                className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700"
                              >
                                <div className="flex items-center justify-between">
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                      <p className="font-medium text-sm text-slate-900 dark:text-white">
                                        {breach!.name}
                                      </p>
                                      <Badge
                                        variant={breach!.severity >= 8 ? 'destructive' : 'secondary'}
                                        className="text-xs"
                                      >
                                        Level {breach!.severity}/10
                                      </Badge>
                                    </div>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                                      {new Date(breach!.breach_date).toLocaleDateString()}
                                    </p>
                                    <div className="flex flex-wrap gap-1 mt-2">
                                      {breach!.data_types_exposed.map(type => (
                                        <Badge key={type} variant="outline" className="text-xs">
                                          {type}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 p-4 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900 rounded-lg">
                          <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-500" />
                          <p className="text-sm text-green-900 dark:text-green-400">
                            This address has not been found in any known data breaches
                          </p>
                        </div>
                      )}

                      <div className="pt-3 border-t border-slate-200 dark:border-slate-700">
                        <p className="text-xs text-slate-500 dark:text-slate-500">
                          Added: {new Date(email.created_at).toLocaleDateString()} at{' '}
                          {new Date(email.created_at).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  </CollapsibleContent>
                </div>
              </Collapsible>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
