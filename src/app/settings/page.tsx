import { AppLayout } from '@/components/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <AppLayout>
      <div className="container mx-auto max-w-4xl py-8 px-4">
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Settings className="h-6 w-6" />
                    Settings
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-center py-20 text-muted-foreground">
                    <Settings className="mx-auto h-12 w-12 mb-4" />
                    <h3 className="text-lg font-semibold">Settings</h3>
                    <p>App settings and preferences will be available here.</p>
                </div>
            </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
