import { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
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
  ChevronRight,
  Loader2
} from 'lucide-react';

// Interfejs zgodny z naszym Backendem (Postgres + Incident Entity)
interface Breach {
  id: number;
  source: string;
  leakedData: string;
  createdAt: string;
}

interface MonitoredEmail {
  id: string;
  email: string;
  isVerified: boolean;
  createdAt: string;
  incidents: Breach[];
}

export function EmailsTab() {
  const [emails, setEmails] = useState<MonitoredEmail[]>([]);
  const [newEmail, setNewEmail] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [expandedEmail, setExpandedEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // 1. Pobieranie danych z backendu NestJS
  const fetchEmails = async () => {
    try {
      setLoading(true);
      // Docelowo dodamy tu nagłówek Authorization z JWT
      const response = await axios.get('http://localhost:3000/emails/list');
      setEmails(response.data);
    } catch (error) {
      console.error("Błąd podczas pobierania danych:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmails();
  }, []);

  // 2. Dodawanie nowego e-maila (wyzwala BullMQ na backendzie)
  const handleAddEmail = async () => {
    if (newEmail && !emails.find(e => e.email === newEmail)) {
      try {
        const response = await axios.post('http://localhost:3000/emails/add', {
          email: newEmail
        });
        
        // Odświeżamy listę po dodaniu
        setEmails([...emails, response.data]);
        setNewEmail('');
        setIsDialogOpen(false);
      } catch (error) {
        alert("Błąd podczas dodawania adresu. Sprawdź połączenie z backendem.");
      }
    }
  };

  // 3. Usuwanie adresu z monitoringu
  const handleRemoveEmail = async (id: string) => {
    if (window.confirm("Czy na pewno chcesz przestać monitorować ten adres?")) {
      try {
        await axios.delete(`http://localhost:3000/emails/${id}`);
        setEmails(emails.filter(e => e.id !== id));
      } catch (error) {
        console.error("Błąd usuwania:", error);
      }
    }
  };

  // Obliczenia statystyk na żywo
  const totalEmails = emails.length;
  const verifiedEmails = emails.filter(e => e.isVerified).length;
  const totalBreaches = emails.reduce((acc, email) => acc + (email.incidents?.length || 0), 0);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Email Management</h2>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Monitor your identities in real-time</p>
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
                We will check this address against our leak database immediately.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="new-email">Email Address</Label>
                <Input
                  id="new-email"
                  type="email"
                  placeholder="name@example.com"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                />
              </div>
              <Alert>
                <Send className="h-4 w-4" />
                <AlertDescription>
                  A verification link will be sent to confirm ownership.
                </AlertDescription>
              </Alert>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleAddEmail}>Add & Scan</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Dynamiczne karty podsumowania */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Monitored</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalEmails}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Verified</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{verifiedEmails}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Total Incidents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{totalBreaches}</div>
          </CardContent>
        </Card>
      </div>

      {/* Lista e-maili z backendu */}
      <div className="space-y-3">
        {emails.map(email => (
          <Card key={email.id} className="overflow-hidden transition-all hover:shadow-md">
            <Collapsible
              open={expandedEmail === email.id}
              onOpenChange={() => setExpandedEmail(expandedEmail === email.id ? null : email.id)}
            >
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <CollapsibleTrigger asChild>
                      <Button variant="ghost" size="sm">
                        {expandedEmail === email.id ? <ChevronDown /> : <ChevronRight />}
                      </Button>
                    </CollapsibleTrigger>
                    
                    <Mail className={email.incidents?.length > 0 ? 'text-red-500' : 'text-green-500'} />
                    
                    <div>
                      <p className="font-semibold">{email.email}</p>
                      <Badge variant={email.isVerified ? "secondary" : "outline"} className="mt-1">
                        {email.isVerified ? <CheckCircle2 className="w-3 h-3 mr-1" /> : <XCircle className="w-3 h-3 mr-1" />}
                        {email.isVerified ? 'Verified' : 'Pending'}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className={`text-xl font-bold ${email.incidents?.length > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {email.incidents?.length || 0}
                      </div>
                      <p className="text-[10px] uppercase text-slate-400 font-bold">Leaks</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => handleRemoveEmail(email.id)}>
                      <Trash2 className="w-4 h-4 text-slate-400 hover:text-red-500" />
                    </Button>
                  </div>
                </div>

                <CollapsibleContent className="pt-4 mt-4 border-t">
                  <div className="pl-12 space-y-4">
                    {email.incidents?.length > 0 ? (
                      email.incidents.map((incident) => (
                        <div key={incident.id} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-md border-l-4 border-red-500">
                          <p className="text-sm font-bold">{incident.source}</p>
                          <p className="text-xs text-slate-500">Detected: {new Date(incident.createdAt).toLocaleDateString()}</p>
                        </div>
                      ))
                    ) : (
                      <div className="flex items-center gap-2 text-green-600 text-sm py-2">
                        <CheckCircle2 className="w-4 h-4" /> No data leaks found for this address.
                      </div>
                    )}
                  </div>
                </CollapsibleContent>
              </div>
            </Collapsible>
          </Card>
        ))}
        {emails.length === 0 && (
          <div className="text-center py-12 border-2 border-dashed rounded-xl">
            <p className="text-slate-400">No emails added yet. Start by adding your first address.</p>
          </div>
        )}
      </div>
    </div>
  );
}
