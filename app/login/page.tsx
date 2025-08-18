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
import supabase from "@/supabase/supabase.setup/db";
import { Github, Chrome } from 'lucide-react';
import { User } from "@supabase/supabase-js";

export default function SignIn() {
    const [user, setUser] = useState<User | null>(null);
    const [checkingAuth, setCheckAuth] = useState<boolean>(false)
    const router = useRouter();

    useEffect(() => {
      // Check if we have OAuth tokens in the URL
      const hash = window.location.hash;
      if (hash.includes('access_token')) {
        // We have OAuth tokens, redirect to dashboard
        router.push('/dashboard');
        return;
      }});

    useEffect(() => {
        const checkAuth = async () => {
            setCheckAuth(true);
            try {
                const { data: { user } } = await supabase.auth.getUser();
                if(user?.id) {
                    setUser(user)
                    router.push('/dashboard');
                }
            } catch (error) {
                console.error('Unexpected Error Occured! ', error);
            } finally {
                setCheckAuth(false);
            }
        }
        checkAuth();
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
            }
        });
        
          if (error) {
          toast.error(error.message);
          return;
          }
        } catch (error) {
            console.error(error);
            toast.error("An unexpected error occurred");
        }
    };

    return (
    <div className="min-h-screen min-w-screen flex items-center justify-center bg-gray-50 p-4 pt-20">
      <div className="w-full max-w-md">
        <Card className="w-full bg-white shadow-lg rounded-lg border">
          <CardHeader>
            <CardTitle>Login to your account</CardTitle>
            <CardDescription>
              Sign in with your preferred OAuth provider
            </CardDescription>
          </CardHeader>
          <CardFooter className="flex-col gap-4">
            <Button
              variant="outline"
              className="w-full"
              onClick={() => handleOAuthSignIn('google')}
            >
              <Chrome className="mr-2 h-4 w-4" />
              Login with Google
            </Button>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => handleOAuthSignIn('github')}
            >
              <Github className="mr-2 h-4 w-4" />
              Login with Github
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}