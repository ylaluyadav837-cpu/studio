'use client';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { getMockPosts, getLoggedInUser } from "@/lib/data"
import { Sparkles, ArrowRight, Gift, HelpCircle, PartyPopper, MapPin } from "lucide-react"

export function AiSuggestions() {
    const user = getLoggedInUser();
    const posts = getMockPosts().filter(p => p.author.id !== user.id).slice(0, 3); // Simple suggestion logic

    const typeDetails = {
        Need: { icon: HelpCircle, color: 'text-blue-500' },
        Offer: { icon: Gift, color: 'text-green-500' },
        Event: { icon: PartyPopper, color: 'text-yellow-500' },
    };

    return (
        <Card className="bg-gradient-to-br from-primary/10 to-background">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl font-headline">
                    <Sparkles className="h-5 w-5 text-accent" />
                    For You
                </CardTitle>
            </CardHeader>
            <CardContent>
                 <Carousel
                    opts={{
                        align: "start",
                    }}
                    className="w-full"
                    >
                    <CarouselContent>
                        {posts.map((post, index) => {
                             const details = typeDetails[post.type];
                             const TypeIcon = details.icon;
                             return (
                                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                                    <div className="p-1">
                                    <Card>
                                        <CardContent className="flex flex-col p-4 gap-3">
                                            <div className="flex items-center gap-2">
                                                <div className={`p-2 rounded-full bg-muted`}>
                                                    <TypeIcon className={`w-5 h-5 ${details.color}`} />
                                                </div>
                                                <p className="text-sm font-semibold truncate">{`"${post.content}"`}</p>
                                            </div>
                                             <div className="flex items-center justify-between text-xs text-muted-foreground">
                                                <span className="flex items-center gap-1">
                                                    <MapPin className="h-3 w-3" />
                                                    {post.distance}
                                                </span>
                                                <Button variant="ghost" size="sm" className="h-auto px-2 py-1">
                                                    View <ArrowRight className="ml-1 h-3 w-3" />
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                    </div>
                                </CarouselItem>
                            )
                        })}
                    </CarouselContent>
                    <CarouselPrevious className="ml-12" />
                    <CarouselNext className="mr-12" />
                </Carousel>
            </CardContent>
        </Card>
    )
}
