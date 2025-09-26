'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { verifyProfile, VerifyProfileOutput } from '@/ai/flows/profile-verification';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, XCircle, Loader2, Sparkles } from 'lucide-react';
import { User } from '@/lib/data';

const formSchema = z.object({
  profileDescription: z.string().min(50, 'Please provide a more detailed description (at least 50 characters).').max(500),
});

export function ProfileVerification({ user }: { user: User }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VerifyProfileOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      profileDescription: user.bio,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);

    try {
      const verificationResult = await verifyProfile(values);
      setResult(verificationResult);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Verification Failed',
        description: 'Something went wrong. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent"/>
                AI Verification Tool
            </CardTitle>
            <CardDescription>
                Use our AI tool to check if your profile is likely to be seen as trustworthy by the community.
            </CardDescription>
        </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent>
            <FormField
              control={form.control}
              name="profileDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Profile Bio</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell your neighbors about yourself..."
                      className="resize-none"
                      rows={5}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex-col items-stretch gap-4">
            <Button type="submit" disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              Verify My Profile
            </Button>
            {result && (
              <Alert variant={result.isVerified ? 'default' : 'destructive'}>
                {result.isVerified ? <CheckCircle className="h-4 w-4 text-primary" /> : <XCircle className="h-4 w-4" />}
                <AlertTitle>{result.isVerified ? 'Looking Good!' : 'Could be Improved'}</AlertTitle>
                <AlertDescription>{result.verificationReason}</AlertDescription>
              </Alert>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
