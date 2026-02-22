import { useState } from 'react';
import { api } from '@/services/api';
import { Session } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ApiStatusIndicator } from '@/components/ApiStatusIndicator';
import { Badge } from '@/components/ui/badge';

import { 
  Shield, Key, Plus, Trash2, RefreshCw, Copy, CheckCircle2, 
  Calendar, Loader2 
} from 'lucide-react';

export function Admin() {
  const [adminKey, setAdminKey] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // New session form
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [newSession, setNewSession] = useState<any>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleAuth = async () => {
    setError('');
    setSuccess('');
    try {
      setIsLoading(true);
      await api.getSessions(adminKey);
      setIsAuthenticated(true);
      loadSessions();
    } catch (err: any) {
      setError('Clé admin invalide');
    } finally {
      setIsLoading(false);
    }
  };

  const loadSessions = async () => {
    try {
      const data = await api.getSessions(adminKey);
      setSessions(data);
    } catch (err) {
      setError('Erreur lors du chargement des sessions');
    }
  };

  const validateDates = (): boolean => {
    if (!startDate || !endDate) {
      setError('Veuillez sélectionner les deux dates');
      return false;
    }
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    const now = new Date();
    now.setHours(0, 0, 0, 0);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      setError('Format de date invalide');
      return false;
    }

    if (end < now) {
      setError('La date de fin doit être dans le futur');
      return false;
    }

    if (end <= start) {
      setError('La date de fin doit être après la date de début');
      return false;
    }

    return true;
  };

  const generateSession = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (!validateDates()) return;
    
    setIsLoading(true);

    try {
      const session = await api.generateSession(startDate, endDate, adminKey);
      setNewSession(session);
      setSuccess('Session créée avec succès !');
      loadSessions();
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la création');
    } finally {
      setIsLoading(false);
    }
  };

  const deleteSession = async (id: string) => {
    if (!confirm('Voulez-vous vraiment supprimer cette session ?')) return;
    
    setError('');
    setSuccess('');
    
    try {
      await api.deleteSession(id, adminKey);
      setSuccess('Session supprimée');
      loadSessions();
    } catch (err) {
      setError('Erreur lors de la suppression');
    }
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Accès Administrateur
            </CardTitle>
            <CardDescription>
              Entrez votre clé admin pour gérer les sessions
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <Alert variant="destructive" className="mb-4">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <div className="space-y-4">
              <div>
                <Label htmlFor="adminKey">Clé Admin</Label>
                <Input
                  id="adminKey"
                  type="password"
                  value={adminKey}
                  onChange={(e) => setAdminKey(e.target.value)}
                  placeholder="Votre clé secrète"
                />
              </div>
              <Button 
                onClick={handleAuth} 
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <Key className="w-4 h-4 mr-2" />
                    Se connecter
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Administration</h1>
            <p className="text-gray-600">Gestion des sessions invités</p>
          </div>
          <div className="flex items-center gap-2">
            <ApiStatusIndicator />
            <Button variant="outline" onClick={() => setIsAuthenticated(false)}>
              Déconnexion
            </Button>
          </div>
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert>
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}

        <Tabs defaultValue="create">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="create">
              <Plus className="w-4 h-4 mr-2" />
              Nouvelle Session
            </TabsTrigger>
            <TabsTrigger value="list">
              <Calendar className="w-4 h-4 mr-2" />
              Sessions Actives
            </TabsTrigger>
          </TabsList>

          <TabsContent value="create" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Créer une Session</CardTitle>
                <CardDescription>
                  Générez un lien magique et un code PIN pour un nouvel invité
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={generateSession} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="startDate">Date d'arrivée</Label>
                      <Input
                        id="startDate"
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="endDate">Date de départ</Label>
                      <Input
                        id="endDate"
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    ) : (
                      <Plus className="w-4 h-4 mr-2" />
                    )}
                    Générer la Session
                  </Button>
                </form>
              </CardContent>
            </Card>

            {newSession && (
              <Card className="border-green-200 bg-green-50">
                <CardHeader>
                  <CardTitle className="text-green-900 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5" />
                    Session Créée
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Magic Link</Label>
                    <div className="flex gap-2">
                      <Input value={newSession.magicLink} readOnly />
                      <Button 
                        variant="outline" 
                        onClick={() => copyToClipboard(newSession.magicLink, 'link')}
                      >
                        {copiedField === 'link' ? (
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Code PIN</Label>
                    <div className="flex gap-2">
                      <Input 
                        value={newSession.pinCode} 
                        readOnly 
                        className="text-center text-2xl tracking-widest font-mono"
                      />
                      <Button 
                        variant="outline" 
                        onClick={() => copyToClipboard(newSession.pinCode, 'pin')}
                      >
                        {copiedField === 'pin' ? (
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <div className="text-sm text-green-800">
                    <p>Valide du {new Date(newSession.startDate).toLocaleDateString('fr-FR')} au {new Date(newSession.endDate).toLocaleDateString('fr-FR')}</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="list">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Sessions Actives</CardTitle>
                  <CardDescription>Liste de toutes les sessions d'accès</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={loadSessions}>
                  <RefreshCw className="w-4 h-4" />
                </Button>
              </CardHeader>
              <CardContent>
                {sessions.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">Aucune session active</p>
                ) : (
                  <div className="space-y-4">
                    {sessions.map((session) => (
                      <div key={session.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <div className="flex items-center gap-2">
                            <Badge variant={session.isActive ? "default" : "secondary"}>
                              {session.isActive ? "Active" : "Inactive"}
                            </Badge>
                            <span className="text-sm text-gray-500">ID: {session.id.slice(0, 8)}...</span>
                          </div>
                          <p className="text-sm mt-1">
                            Du {new Date(session.startDate).toLocaleDateString('fr-FR')} au {new Date(session.endDate).toLocaleDateString('fr-FR')}
                          </p>
                        </div>
                        <Button 
                          variant="destructive" 
                          size="sm"
                          onClick={() => deleteSession(session.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
