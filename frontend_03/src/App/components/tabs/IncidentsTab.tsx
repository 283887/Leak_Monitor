import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import {
  Plus,
  AlertCircle,
  CheckCircle2,
  Clock,
  FileText
} from 'lucide-react';
import { mockIncidents, type IncidentReport } from '../../data/mockData';

export function IncidentsTab() {
  const [incidents, setIncidents] = useState<IncidentReport[]>(mockIncidents);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newIncident, setNewIncident] = useState({
    title: '',
    description: ''
  });

  const handleSubmitIncident = () => {
    if (newIncident.title && newIncident.description) {
      const incident: IncidentReport = {
        id: String(incidents.length + 1),
        title: newIncident.title,
        description: newIncident.description,
        status: 'otwarty',
        created_at: new Date().toISOString(),
        resolved_at: null
      };
      setIncidents([incident, ...incidents]);
      setNewIncident({ title: '', description: '' });
      setIsDialogOpen(false);
    }
  };

  const handleUpdateStatus = (id: string, status: IncidentReport['status']) => {
    setIncidents(incidents.map(incident =>
      incident.id === id
        ? {
            ...incident,
            status,
            resolved_at: status === 'rozwiązany' ? new Date().toISOString() : incident.resolved_at
          }
        : incident
    ));
  };

  const getStatusBadge = (status: IncidentReport['status']) => {
    switch (status) {
      case 'otwarty':
        return (
          <Badge variant="destructive" className="gap-1">
            <AlertCircle className="w-3 h-3" />
            Otwarty
          </Badge>
        );
      case 'w trakcie':
        return (
          <Badge variant="secondary" className="gap-1">
            <Clock className="w-3 h-3" />
            W trakcie
          </Badge>
        );
      case 'rozwiązany':
        return (
          <Badge variant="outline" className="gap-1">
            <CheckCircle2 className="w-3 h-3" />
            Rozwiązany
          </Badge>
        );
    }
  };

  const openIncidents = incidents.filter(i => i.status === 'otwarty').length;
  const inProgressIncidents = incidents.filter(i => i.status === 'w trakcie').length;
  const resolvedIncidents = incidents.filter(i => i.status === 'rozwiązany').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Zgłoszenia incydentów</h2>
          <p className="text-slate-600 mt-1">Zgłaszaj i śledź problemy bezpieczeństwa</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Nowe zgłoszenie
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Zgłoś incydent bezpieczeństwa</DialogTitle>
              <DialogDescription>
                Opisz problem lub podejrzaną aktywność związaną z Twoim kontem
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="incident-title">Tytuł zgłoszenia</Label>
                <Input
                  id="incident-title"
                  placeholder="Krótki opis problemu"
                  value={newIncident.title}
                  onChange={(e) => setNewIncident({ ...newIncident, title: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="incident-description">Szczegółowy opis</Label>
                <Textarea
                  id="incident-description"
                  placeholder="Opisz dokładnie, co się wydarzyło, kiedy to zauważyłeś i jakie kroki już podjąłeś..."
                  rows={6}
                  value={newIncident.description}
                  onChange={(e) => setNewIncident({ ...newIncident, description: e.target.value })}
                />
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-900 font-medium mb-2">Informacje do zgłoszenia:</p>
                <ul className="text-xs text-blue-700 space-y-1 ml-4 list-disc">
                  <li>Data i czas zaobserwowania problemu</li>
                  <li>Adresy e-mail, których dotyczy incydent</li>
                  <li>Podejrzane IP lub lokalizacje</li>
                  <li>Wszelkie nietypowe powiadomienia lub wiadomości</li>
                  <li>Kroki, które już podjąłeś w odpowiedzi</li>
                </ul>
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Anuluj
                </Button>
                <Button onClick={handleSubmitIncident}>
                  Wyślij zgłoszenie
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Otwarte</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{openIncidents}</div>
            <p className="text-xs text-slate-600 mt-1">Wymagają uwagi</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">W trakcie</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">{inProgressIncidents}</div>
            <p className="text-xs text-slate-600 mt-1">W rozwiązywaniu</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Rozwiązane</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{resolvedIncidents}</div>
            <p className="text-xs text-slate-600 mt-1">Zamknięte pomyślnie</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {incidents.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="w-12 h-12 text-slate-400 mb-4" />
              <p className="text-slate-600 mb-2">Brak zgłoszeń</p>
              <p className="text-sm text-slate-500">Nie masz żadnych zgłoszonych incydentów</p>
            </CardContent>
          </Card>
        ) : (
          incidents.map((incident) => (
            <Card key={incident.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-lg">{incident.title}</CardTitle>
                      {getStatusBadge(incident.status)}
                    </div>
                    <CardDescription className="flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      Zgłoszono: {new Date(incident.created_at).toLocaleDateString('pl-PL')} o{' '}
                      {new Date(incident.created_at).toLocaleTimeString('pl-PL')}
                    </CardDescription>
                  </div>
                  <Select
                    value={incident.status}
                    onValueChange={(value) => handleUpdateStatus(incident.id, value as IncidentReport['status'])}
                  >
                    <SelectTrigger className="w-[150px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="otwarty">Otwarty</SelectItem>
                      <SelectItem value="w trakcie">W trakcie</SelectItem>
                      <SelectItem value="rozwiązany">Rozwiązany</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Opis incydentu</h4>
                    <p className="text-sm text-slate-700 whitespace-pre-wrap">
                      {incident.description}
                    </p>
                  </div>

                  {incident.status === 'rozwiązany' && incident.resolved_at && (
                    <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-green-900">Incydent rozwiązany</p>
                        <p className="text-xs text-green-700">
                          Zamknięto {new Date(incident.resolved_at).toLocaleDateString('pl-PL')} o{' '}
                          {new Date(incident.resolved_at).toLocaleTimeString('pl-PL')}
                        </p>
                      </div>
                    </div>
                  )}

                  {incident.status === 'otwarty' && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-red-900">Wymaga uwagi</p>
                        <p className="text-xs text-red-700">
                          To zgłoszenie oczekuje na rozpatrzenie
                        </p>
                      </div>
                    </div>
                  )}

                  {incident.status === 'w trakcie' && (
                    <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                      <Clock className="w-5 h-5 text-amber-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-amber-900">W trakcie rozwiązywania</p>
                        <p className="text-xs text-amber-700">
                          Pracujemy nad rozwiązaniem tego problemu
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Kiedy zgłaszać incydent?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <p className="text-sm font-medium text-slate-900">Zgłoś incydent, jeśli:</p>
            <ul className="text-sm text-slate-700 space-y-2 ml-4 list-disc">
              <li>Zauważyłeś podejrzane logowanie z nieznanej lokalizacji lub urządzenia</li>
              <li>Otrzymałeś powiadomienie o zmianie hasła, której nie dokonałeś</li>
              <li>Znalazłeś swój e-mail w nowym wycieku, który nie jest jeszcze w naszej bazie</li>
              <li>Ktoś próbował uzyskać dostęp do Twojego konta</li>
              <li>Zauważyłeś nietypową aktywność na kontach powiązanych z monitorowanymi e-mailami</li>
              <li>Otrzymałeś podejrzane wiadomości phishingowe</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
