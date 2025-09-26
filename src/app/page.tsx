import { AppLayout } from '@/components/app-layout';
import { PostCard } from '@/components/post-card';
import { StatusReel } from '@/components/status-reel';
import { getMockPosts } from '@/lib/data';

export default function Home() {
  const posts = getMockPosts();

  return (
    <AppLayout>
      <div className="container mx-auto max-w-2xl py-8 px-4">
        <div className="space-y-6">
          <StatusReel />
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
