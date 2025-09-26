import { getMockUsers, getLoggedInUser } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Clock, PlusCircle } from 'lucide-react';

export function StatusReel() {
  const users = getMockUsers();
  const loggedInUser = getLoggedInUser();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl font-headline">
          <Clock className="h-5 w-5" />
          Recent Updates
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="w-full whitespace-nowrap rounded-md">
          <div className="flex w-max space-x-4 pb-4">
            <figure className="shrink-0 text-center">
              <div className="overflow-hidden rounded-full relative">
                <button className="w-20 h-20 p-1 bg-muted rounded-full">
                    <Avatar className="w-full h-full border-2 border-background">
                    <AvatarImage src={loggedInUser.avatarUrl} alt={loggedInUser.name} />
                    <AvatarFallback>{loggedInUser.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                     <div className="absolute bottom-0 right-0 bg-primary text-primary-foreground rounded-full p-0.5 border-2 border-background">
                        <PlusCircle className="w-5 h-5" />
                    </div>
                </button>
              </div>
              <figcaption className="pt-2 text-xs text-muted-foreground truncate w-20">
                Add Status
              </figcaption>
            </figure>

            {users.map(user => (
              <figure key={user.id} className="shrink-0 text-center">
                <div className="overflow-hidden rounded-full">
                  <button className="w-20 h-20 p-1 bg-gradient-to-tr from-yellow-400 to-primary rounded-full">
                     <Avatar className="w-full h-full border-2 border-background">
                        <AvatarImage src={user.avatarUrl} alt={user.name} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </button>
                </div>
                <figcaption className="pt-2 text-xs text-muted-foreground truncate w-20">
                  {user.name.split(' ')[0]}
                </figcaption>
              </figure>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
