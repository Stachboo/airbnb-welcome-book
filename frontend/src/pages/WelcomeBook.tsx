import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { api } from '@/services/api';
import { WifiConfig } from '@/types';
import { ApiStatusIndicator } from '@/components/ApiStatusIndicator';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { 
  Wifi, Phone, MapPin, Coffee, Thermometer, 
  Trash2, LogOut, Copy, CheckCircle2, Sun, Moon
} from 'lucide-react';

export function WelcomeBook() {
  const { logout, user } = useAuth();
  const [wifi, setWifi] = useState<WifiConfig | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    api.getWifiConfig()
      .then(setWifi)
      .catch(err => console.error('Erreur WiFi:', err));
  }, []);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      {/* Header */}
      <header className="bg-amber-900 text-white py-6 px-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Riad Marrakech</h1>
            <p className="text-amber-200 text-sm">Votre maison loin de chez vous</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-white/10 rounded-lg">
              <ApiStatusIndicator />
            </div>
            <Button variant="ghost" size="sm" onClick={logout} className="text-white hover:bg-amber-800">
              <LogOut className="w-4 h-4 mr-2" />
              Déconnexion
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Welcome Message */}
        <Card className="border-amber-200">
          <CardHeader>
            <CardTitle className="text-amber-900">Bienvenue !</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Nous sommes ravis de vous accueillir dans notre riad. Ce guide numérique 
              contient toutes les informations dont vous avez besoin pour un séjour parfait.
            </p>
          </CardContent>
        </Card>

        {/* WiFi Card */}
        {wifi && (
          <Card className="bg-gradient-to-r from-amber-100 to-orange-50 border-amber-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-amber-900">
                <Wifi className="w-5 h-5" />
                Connexion WiFi
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Réseau</p>
                  <p className="font-semibold text-lg">{wifi.ssid}</p>
                </div>
                <Badge variant="secondary">Gratuit</Badge>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Mot de passe</p>
                  <p className="font-mono text-lg">{wifi.password}</p>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => copyToClipboard(wifi.password)}
                >
                  {copied ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* FAQ Accordion */}
        <Card>
          <CardHeader>
            <CardTitle>Informations Pratiques</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="checkin">
                <AccordionTrigger className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-600" />
                  Arrivée & Départ
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-2">
                  <p><strong>Check-in :</strong> À partir de 15h00</p>
                  <p><strong>Check-out :</strong> Avant 11h00</p>
                  <p>Les bagages peuvent être déposés plus tôt sur demande.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="amenities">
                <AccordionTrigger className="flex items-center gap-2">
                  <Coffee className="w-4 h-4 text-amber-600" />
                  Équipements
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-2">
                  <ul className="list-disc list-inside space-y-1">
                    <li>Climatisation dans toutes les chambres</li>
                    <li>Cuisine équipée à disposition</li>
                    <li>Terrasse avec vue sur la médina</li>
                    <li>Petit-déjeuner inclus (8h-10h)</li>
                    <li>Service de ménage quotidien</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="climate">
                <AccordionTrigger className="flex items-center gap-2">
                  <Thermometer className="w-4 h-4 text-amber-600" />
                  Climatisation & Chauffage
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-2">
                  <p>La télécommande de climatisation est dans le tiroir de la table de nuit.</p>
                  <p>Mode recommandé : Auto à 22°C pour un confort optimal.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="contact">
                <AccordionTrigger className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-600" />
                  Contacts d'Urgence
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-2">
                  <p><strong>Hôte :</strong> +212 6XX-XXXXXX</p>
                  <p><strong>Urgences :</strong> 19 (Pompiers) / 19 (SAMU)</p>
                  <p><strong>Police :</strong> 19</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="rules">
                <AccordionTrigger className="flex items-center gap-2">
                  <Sun className="w-4 h-4 text-amber-600" />
                  Règles de la Maison
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-2">
                  <ul className="list-disc list-inside space-y-1">
                    <li>Non-fumeur à l'intérieur (terrasse autorisée)</li>
                    <li>Pas de fêtes après 22h (respect des voisins)</li>
                    <li>Éteindre les lumières et la clim en sortant</li>
                    <li>Fermer à clé la porte d'entrée</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="trash">
                <AccordionTrigger className="flex items-center gap-2">
                  <Trash2 className="w-4 h-4 text-amber-600" />
                  Gestion des Déchets
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-2">
                  <p>Les poubelles sont dans la cour intérieure.</p>
                  <p>Collection : Lundi, Mercredi, Vendredi (matin)</p>
                  <p>Veuillez trier les recyclables (plastique, verre).</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="recommendations">
                <AccordionTrigger className="flex items-center gap-2">
                  <Moon className="w-4 h-4 text-amber-600" />
                  Nos Recommandations
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-2">
                  <p><strong>Restaurants :</strong> Le Jardin, Nomad, Café des Épices</p>
                  <p><strong>Hamman :</strong> Hammam de la Rose, Les Bains de Marrakech</p>
                  <p><strong>Souk :</strong> Souk Semmarine (artisanat), Souk des épices</p>
                  <p><strong>À visiter :</strong> Jardin Majorelle, Palais Bahia, Medersa Ben Youssef</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* Footer */}
        <footer className="text-center text-gray-500 text-sm py-8">
          <p>Bon séjour à Marrakech !</p>
          <p className="mt-2">Session ID: {user?.sessionId}</p>
        </footer>
      </main>
    </div>
  );
}
