'use client';
import type { Post } from '@/lib/data';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Gift, HelpCircle, PartyPopper, MapPin } from 'lucide-react';

const typeDetails = {
  Need: { icon: HelpCircle, color: 'bg-blue-500' },
  Offer: { icon: Gift, color: 'bg-green-500' },
  Event: { icon: PartyPopper, color: 'bg-yellow-500' },
};

export function MapView({ posts }: { posts: Post[] }) {
  return (
    <div className="relative w-full aspect-[16/9] bg-muted rounded-lg overflow-hidden border">
      <img src="https://images.unsplash.com/photo-1599994801899-7dd098b16a4b?q=80&w=2070&auto=format&fit=crop" alt="Map background" className="w-full h-full object-cover opacity-50" />
      <div className="absolute inset-0">
        {posts.map((post) => {
          const details = typeDetails[post.type];
          const TypeIcon = details.icon;
          return (
            <Popover key={post.id}>
              <PopoverTrigger
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{ top: post.location.top, left: post.location.left }}
              >
                <span className={`flex h-8 w-8 rounded-full items-center justify-center text-white ${details.color} shadow-lg animate-pulse`}>
                  <TypeIcon className="h-5 w-5" />
                </span>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="flex gap-4">
                  <Avatar className="h-10 w-10 border-2 border-primary/50">
                    <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
                    <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{post.author.name}</p>
                    <p className="text-sm text-muted-foreground line-clamp-2">{post.content}</p>
                     <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                        <span>{post.createdAt}</span>
                        <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {post.distance}
                        </span>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          );
        })}
      </div>
    </div>
  );
}
