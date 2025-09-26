import { AppLayout } from '@/components/app-layout';
import { PostForm } from '@/components/post-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusSquare } from 'lucide-react';

export default function PostPage() {
  return (
    <AppLayout>
      <div className="container mx-auto max-w-2xl py-8 px-4">
         <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <PlusSquare className="h-6 w-6" />
                    Create a New Post
                </CardTitle>
            </CardHeader>
            <CardContent>
                <PostForm />
            </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
