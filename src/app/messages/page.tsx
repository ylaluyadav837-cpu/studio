import { AppLayout } from '@/components/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare } from 'lucide-react';

export default function MessagesPage() {
  return (
    <AppLayout>
      <div className="container mx-auto max-w-4xl py-8 px-4">
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-6 w-6" />
                    Messages
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-center py-20 text-muted-foreground">
                    <MessageSquare className="mx-auto h-12 w-12 mb-4" />
                    <h3 className="text-lg font-semibold">No messages yet</h3>
                    <p>When you connect with neighbors, your messages will appear here.</p>
                </div>
            </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
