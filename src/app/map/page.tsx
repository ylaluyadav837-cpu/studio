import { AppLayout } from '@/components/app-layout';
import { MapView } from '@/components/map-view';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getMockPosts } from '@/lib/data';
import { Map } from 'lucide-react';

export default function MapPage() {
    const posts = getMockPosts();
  return (
    <AppLayout>
      <div className="container mx-auto max-w-6xl py-8 px-4">
         <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Map className="h-6 w-6" />
                    Nearby Posts
                </CardTitle>
            </CardHeader>
            <CardContent>
                <MapView posts={posts} />
            </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
