'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/app-layout';
import { PostCard } from '@/components/post-card';
import { StatusReel } from '@/components/status-reel';
import { getMockPosts, Post } from '@/lib/data';
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AiSuggestions } from '@/components/ai-suggestions';
import { Sparkles, ListFilter, Gift, HelpCircle, PartyPopper } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  const allPosts = getMockPosts();
  const [filter, setFilter] = useState<'all' | 'Need' | 'Offer' | 'Event'>('all');

  const filteredPosts = allPosts.filter(post => {
    if (filter === 'all') return true;
    return post.type === filter;
  });

  return (
    <AppLayout>
      <div className="container mx-auto max-w-2xl py-8 px-4">
        <div className="space-y-6">
          <StatusReel />

          <AiSuggestions />

          <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl font-headline">
                    <ListFilter className="h-5 w-5" />
                    Community Feed
                </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={filter} onValueChange={(value) => setFilter(value as any)} className="w-full mb-6">
                  <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="all">All</TabsTrigger>
                      <TabsTrigger value="Need" className="gap-2"><HelpCircle className="h-4 w-4"/>Needs</TabsTrigger>
                      <TabsTrigger value="Offer" className="gap-2"><Gift className="h-4 w-4"/>Offers</TabsTrigger>
                      <TabsTrigger value="Event" className="gap-2"><PartyPopper className="h-4 w-4"/>Events</TabsTrigger>
                  </TabsList>
              </Tabs>

              <div className="space-y-6">
                {filteredPosts.length > 0 ? (
                  filteredPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))
                ) : (
                    <div className="text-center py-10 text-muted-foreground">
                        <p>No posts found for the selected filter.</p>
                    </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
