import { AppLayout } from '@/components/app-layout';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getLoggedInUser, getMockPosts, User } from '@/lib/data';
import { CheckCircle, Mail, Edit } from 'lucide-react';
import { PostCard } from '@/components/post-card';
import { ProfileVerification } from './verification-form';

export default function ProfilePage() {
    const user = getLoggedInUser();
    const userPosts = getMockPosts().filter(p => p.author.id === user.id);
    const isVerifiedNeighbor = user.isVerified && user.helpfulness > 85;

    return (
        <AppLayout>
            <div className="container mx-auto max-w-4xl py-8 px-4">
                <Card className="mb-8">
                    <CardContent className="p-6">
                        <div className="flex flex-col sm:flex-row items-center gap-6">
                            <Avatar className="w-24 h-24 sm:w-32 sm:h-32 border-4 border-primary">
                                <AvatarImage src={user.avatarUrl} alt={user.name} />
                                <AvatarFallback className="text-4xl">{user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 text-center sm:text-left">
                                <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                                    <h1 className="text-3xl font-bold font-headline">{user.name}</h1>
                                    {isVerifiedNeighbor && <CheckCircle className="h-7 w-7 text-accent" />}
                                </div>
                                <p className="text-muted-foreground mb-4">{user.bio}</p>
                                <div className="flex gap-4 justify-center sm:justify-start">
                                    <Button>
                                        <Mail className="mr-2 h-4 w-4" /> Message
                                    </Button>
                                    <Button variant="outline">
                                        <Edit className="mr-2 h-4 w-4" /> Edit Profile
                                    </Button>
                                </div>
                            </div>
                            <div className="flex flex-row sm:flex-col gap-4 text-center">
                                <div className="p-4 rounded-lg bg-muted">
                                    <p className="text-2xl font-bold">{user.rating}</p>
                                    <p className="text-sm text-muted-foreground">Rating</p>
                                </div>
                                <div className="p-4 rounded-lg bg-muted">
                                    <p className="text-2xl font-bold">{user.helpfulness}%</p>
                                    <p className="text-sm text-muted-foreground">Helpfulness</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-6">
                        <h2 className="text-2xl font-bold font-headline">My Posts</h2>
                         {userPosts.length > 0 ? (
                            userPosts.map(post => <PostCard key={post.id} post={post} />)
                         ) : (
                            <Card>
                                <CardContent className="p-6 text-center text-muted-foreground">
                                    You haven't posted anything yet.
                                </CardContent>
                            </Card>
                         )}
                    </div>
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold font-headline">Profile Verification</h2>
                        <ProfileVerification user={user} />
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
