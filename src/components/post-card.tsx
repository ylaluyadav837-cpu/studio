
import Image from 'next/image';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Post } from '@/lib/data';
import { MessageCircle, Heart, MoreHorizontal, Zap, Gift, HelpCircle, PartyPopper, Share2, MapPin, CheckCircle } from 'lucide-react';

const typeDetails = {
  Need: { icon: HelpCircle, variant: 'secondary' as const },
  Offer: { icon: Gift, variant: 'default' as const },
  Event: { icon: PartyPopper, variant: 'outline' as const },
}

export function PostCard({ post }: { post: Post }) {
  const details = typeDetails[post.type];
  const TypeIcon = details.icon;
  const isAuthorVerified = post.author.isVerified && post.author.helpfulness > 85;

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="flex flex-row items-center gap-4 p-4">
        <Link href={`/profile/${post.author.id}`}>
          <Avatar className="h-11 w-11 border-2 border-primary/50">
            <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
            <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-2">
             <Link href={`/profile/${post.author.id}`} className="font-semibold hover:underline">{post.author.name}</Link>
            {isAuthorVerified && <CheckCircle className="h-5 w-5 text-accent" />}
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{post.createdAt}</span>
            <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {post.distance}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
            <Badge variant={details.variant} className="capitalize">
                <TypeIcon className="w-3 h-3 mr-1.5" />
                {post.type}
            </Badge>
            {post.isBoosted && <Badge className="bg-accent text-accent-foreground hover:bg-accent/90"><Zap className="w-3 h-3 mr-1.5" /> Boosted</Badge>}
        </div>
        <Button variant="ghost" size="icon" className="rounded-full">
          <MoreHorizontal className="h-5 w-5" />
        </Button>
      </CardHeader>
      <CardContent className="px-4 pb-4 pt-0">
        <p className="mb-4">{post.content}</p>
        {post.imageUrl && (
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border">
            <Image
              src={post.imageUrl}
              alt="Post image"
              fill
              className="object-cover"
              data-ai-hint={post.imageHint}
            />
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between p-2 bg-muted/50">
        <Button variant="ghost" className="flex-1 flex items-center gap-2 text-muted-foreground hover:text-foreground">
          <Heart className="h-5 w-5" />
          <span>Like</span>
        </Button>
        <Button variant="ghost" className="flex-1 flex items-center gap-2 text-muted-foreground hover:text-foreground">
          <MessageCircle className="h-5 w-5" />
          <span>Comment ({post.comments.length})</span>
        </Button>
        <Button variant="ghost" className="flex-1 flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <Share2 className="h-5 w-5" />
            <span>Share</span>
        </Button>
        <Button variant="ghost" className="flex-1 flex items-center gap-2 text-accent-foreground hover:bg-accent/50">
          <Zap className="h-5 w-5 text-accent" />
          <span className="font-bold">Boost</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
