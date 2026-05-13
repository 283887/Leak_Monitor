import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import {
  Clock,
  MapPin,
  Monitor,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Globe
} from 'lucide-react';
import { mockLoginHistory } from '../../data/mockData';

export function LoginHistoryTab() {
  const failedLogins = mockLoginHistory.filter(login => !login.success);
  const suspiciousIPs = new Set(
    mockLoginHistory
      .filter(login => !login.ip_address.startsWith('192.168'))
      .map(login => login.ip_address)
  );

  const getDeviceInfo = (userAgent: string) => {
    if (userAgent.includes('Windows')) return { os: 'Windows', icon: '🖥️' };
    if (userAgent.includes('Mac OS X')) return { os: 'macOS', icon: '🍎' };
    if (userAgent.includes('Linux')) return { os: 'Linux', icon: '🐧' };
    if (userAgent.includes('iPhone')) return { os: 'iOS', icon: '📱' };
    if (userAgent.includes('Android')) return { os: 'Android', icon: '📱' };
    return { os: 'Unknown', icon: '❓' };
  };

  const getBrowser = (userAgent: string) => {
    if (userAgent.includes('Chrome')) return 'Chrome';
    if (userAgent.includes('Firefox')) return 'Firefox';
    if (userAgent.includes('Safari')) return 'Safari';
    if (userAgent.includes('Edge')) return 'Edge';
    return 'Unknown';
  };

  const getIPLocation = (ip: string) => {
    // Mock IP geolocation data
    const ipLocations: Record<string, { city: string; country: string; flag: string }> = {
      '192.168.1.100': { city: 'Local Network', country: 'LAN', flag: '🏠' },
      '203.0.113.42': { city: 'Moscow', country: 'Russia', flag: '🇷🇺' },
      '198.51.100.15': { city: 'New York', country: 'USA', flag: '🇺🇸' },
    };
    return ipLocations[ip] || { city: 'Unknown', country: 'Unknown', flag: '🌍' };
  };

  const isLocalIP = (ip: string) => {
    return ip.startsWith('192.168') || ip.startsWith('10.') || ip.startsWith('172.');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Login History</h2>
        <p className="text-slate-600 dark:text-slate-400 mt-1">Monitor your account activity</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-slate-600 dark:text-slate-400">Total Logins</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 dark:text-white">{mockLoginHistory.length}</div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Recent attempts</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-slate-600 dark:text-slate-400">Failed Attempts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600 dark:text-red-500">{failedLogins.length}</div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              {failedLogins.length > 0 ? 'Unauthorized access detected' : 'No issues'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-slate-600 dark:text-slate-400">Suspicious IPs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-amber-600 dark:text-amber-500">{suspiciousIPs.size}</div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              {suspiciousIPs.size > 0 ? 'Requires review' : 'All clear'}
            </p>
          </CardContent>
        </Card>
      </div>

      {failedLogins.length > 0 && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Unauthorized Login Attempts Detected</AlertTitle>
          <AlertDescription>
            {failedLogins.length} failed login attempts were recorded.
            Review the details below and consider changing your password if you don't recognize these attempts.
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Recent Logins</CardTitle>
          <CardDescription>
            Detailed list of all access attempts to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Status</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>IP Address</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Device</TableHead>
                <TableHead>Browser</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockLoginHistory.map((login) => {
                const device = getDeviceInfo(login.user_agent);
                const browser = getBrowser(login.user_agent);
                const isLocal = isLocalIP(login.ip_address);
                const location = getIPLocation(login.ip_address);

                return (
                  <TableRow key={login.id}>
                    <TableCell>
                      {login.success ? (
                        <Badge variant="secondary" className="gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          Success
                        </Badge>
                      ) : (
                        <Badge variant="destructive" className="gap-1">
                          <XCircle className="w-3 h-3" />
                          Failed
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-slate-400" />
                        <div>
                          <div className="text-sm font-medium text-slate-900 dark:text-white">
                            {new Date(login.login_time).toLocaleDateString()}
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-400">
                            {new Date(login.login_time).toLocaleTimeString()}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <div>
                          <div className="text-sm font-medium font-mono text-slate-900 dark:text-white">
                            {login.ip_address}
                          </div>
                          {!isLocal && (
                            <Badge variant="outline" className="text-xs mt-1">
                              External IP
                            </Badge>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{location.flag}</span>
                        <div>
                          <div className="text-sm font-medium text-slate-900 dark:text-white">
                            {location.city}
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-400">
                            {location.country}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{device.icon}</span>
                        <span className="text-sm text-slate-900 dark:text-white">{device.os}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Monitor className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-900 dark:text-white">{browser}</span>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Security Tips</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900 rounded-lg">
            <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-medium text-sm text-blue-900 dark:text-blue-400">Review regularly</p>
              <p className="text-xs text-blue-700 dark:text-blue-500 mt-1">
                Check your login history at least once a week to detect unauthorized access
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-900 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-medium text-sm text-amber-900 dark:text-amber-400">Respond to suspicious activity</p>
              <p className="text-xs text-amber-700 dark:text-amber-500 mt-1">
                If you see unknown locations or devices, change your password immediately
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-950/30 border border-green-100 dark:border-green-900 rounded-lg">
            <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-medium text-sm text-green-900 dark:text-green-400">Use unique passwords</p>
              <p className="text-xs text-green-700 dark:text-green-500 mt-1">
                Each account should have a different, strong password with at least 12 characters
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
