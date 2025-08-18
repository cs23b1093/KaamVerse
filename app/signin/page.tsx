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
import { useUser } from "@/components/user-provider";

interface User {
  id: string
  full_name: string,
  email: string,
  avatar_url: string,
}

export default function SignIn() {
    const [user, setUser] = useState<User | null>({
      id: '',
      full_name: '',
      email: '',
      avatar_url: ''
    });
    const [authError, setAuthError] = useState<string>("");
    const [checkingAuth, setCheckAuth] = useState(false);
    const router = useRouter();
    
    useEffect(() => {
      // Check if we have OAuth tokens in the URL
      const hash = window.location.hash;
      if (hash.includes('access_token')) {
        // We have OAuth tokens, redirect to dashboard
        router.push('/dashboard');
        return;
      }
      
      const CheckAuth = () => {
        setCheckAuth(true);
        try {
          const data = useUser();
          if(!data) throw new Error('No user data');
          setUser({
            id: data.user.id,
            full_name: data.user.full_name,
            email: data.user.email,
            avatar_url: data.user.avatar_url
          });
        } catch (error) {
          console.error(error);
        } finally {
          setCheckAuth(false);
        }
      }
      CheckAuth();
    }, [router])

    if (checkingAuth) {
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

  if(checkingAuth) {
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