'use client'

import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useState, useEffect } from "react"
import { toast } from 'react-toastify';
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation";
import supabase from '@/supabase/supabase.setup/db'
import { Github, Chrome } from 'lucide-react';
import { useAuth } from '@/components/user-provider';

export default function SignIn() {
    const [loadingItems, setLoadingItems] = useState<boolean>(false);
    const router = useRouter();
    const { user, loading } = useAuth();
    
      useEffect(() => {
        setLoadingItems(true);
        const checkAuth = async () => {
          try {
              if (!user && loading != true) router.push('/user/auth/signin');
          } catch (error) {
              console.error(`Error: ${error}`);
            } finally {
            setLoadingItems(true);
              }
        }
        checkAuth();
  }, [router, user, loading])

    if (loading) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/20 p-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      );
    }

  const handleOAuthSignIn = async (provider: 'google' | 'github') => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/dashboard`
        }});
      if (error) {
        router.push('/signin');
        console.error(error)
        return;
      }
      // The OAuth flow will redirect the user, so we don't need to do anything else here
    } catch (error) {
      console.error(error);
      toast.error("An unexpected error occurred");
    }
  };

  if(loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/20 p-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4 pt-20">
        <div className="w-full max-w-sm">
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Sign In to your Account</CardTitle>
              <CardDescription>
                Sign in with your preferred OAuth provider
              </CardDescription>
            </CardHeader>
            <CardFooter className="flex-col gap-2">
              <Button variant="outline" className="w-full" onClick={() => handleOAuthSignIn('google')}>
                <Chrome className="mr-2 h-4 w-4" />
                Sign In with Google
              </Button>
              <Button variant="outline" className="w-full" onClick={() => handleOAuthSignIn('github')}>
                <Github className="mr-2 h-4 w-4" />
                Sign In with Github
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    )
}