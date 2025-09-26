'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { getLoggedInUser } from '@/lib/data';
import { Image as ImageIcon, Send, Gift, HelpCircle, PartyPopper, Video } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

export function PostForm() {
  const user = getLoggedInUser();

  return (
    <Tabs defaultValue="need" className="w-full">
        <div className="flex items-start gap-4">
            <Avatar className="hidden h-10 w-10 sm:flex border-2 border-primary/50">
                <AvatarImage src={user.avatarUrl} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="grid w-full gap-2">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="need" className="gap-2"><HelpCircle className="h-4 w-4" />Need</TabsTrigger>
                    <TabsTrigger value="offer" className="gap-2"><Gift className="h-4 w-4" />Offer</TabsTrigger>
                    <TabsTrigger value="event" className="gap-2"><PartyPopper className="h-4 w-4" />Event</TabsTrigger>
                </TabsList>
                <TabsContent value="need" className="mt-0">
                    <Textarea placeholder={`What do you need, ${user.name.split(' ')[0]}?`} className="min-h-[80px] text-base" />
                </TabsContent>
                 <TabsContent value="offer" className="mt-0">
                    <Textarea placeholder={`What can you offer, ${user.name.split(' ')[0]}?`} className="min-h-[80px] text-base" />
                </TabsContent>
                 <TabsContent value="event" className="mt-0">
                    <Textarea placeholder={`What event are you hosting, ${user.name.split(' ')[0]}?`} className="min-h-[80px] text-base" />
                </TabsContent>
            </div>
        </div>
        <div className="flex justify-between items-center mt-4">
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                    <ImageIcon className="h-5 w-5 text-muted-foreground" />
                </Button>
                 <Button variant="ghost" size="icon">
                    <Video className="h-5 w-5 text-muted-foreground" />
                </Button>
            </div>
            <Button>
                Post <Send className="ml-2 h-4 w-4" />
            </Button>
        </div>
    </Tabs>
  );
}
