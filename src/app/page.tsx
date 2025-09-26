import { AppLayout } from '@/components/app-layout';
import { PostForm } from '@/components/post-form';
import { PostCard } from '@/components/post-card';
import { getMockPosts } from '@/lib/data';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const posts = getMockPosts();

  return (
    <AppLayout>
      <div className="container mx-auto max-w-2xl py-8 px-4">
        <PostForm />
        <Separator className="my-8" />
        <div className="space-y-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
