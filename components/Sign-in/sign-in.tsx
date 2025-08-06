'use client'

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { createClient} from '@supabase/supabase-js'
import { useState, useEffect } from "react"
import { toast } from 'react-toastify';
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/router";


export default function SignIn() {
  const [user, setUser] = useState<object>();
    const [authError, setAuthError] = useState("");
    const [email, setEmail] = useState<string | ''>("");
    const [password, setPassword] = useState<string | ''>('');
    const [loading, setLoading] = useState(false);   
    const [checkingAuth, setCheckAuth] = useState(false);
    // const [theme, useTheme] = useState<'light' | 'dark'>('light');
    const router = useRouter();
    
    useEffect(() => {
      const handlecheckAuth = async () => {
        try {
          setCheckAuth(true);
          const { data: { session } } = await supabase.auth.getSession();
          if(session?.user) {
            setUser(session.user)
          } else {
            router.push('/login')
            }
          }
          catch (error) {
            toast.error('Auth error Occured!');
            router.push("/login");
        } finally {
          setCheckAuth(false);
        }
      }  
      handlecheckAuth();
    })

    const supabaseUrl = 'https://dbjwpknwfnbunautrmyr.supabase.co'
    const supabaseKey = process.env.SUPABASE_KEY;
    if(!supabaseKey) {
      return null;
    }
    const supabase = createClient(supabaseUrl, supabaseKey)

    const handleSignup = async () => {
      // e.preventDefault();
      setLoading(true);

      try {
        if(!email || !password) 
        if(!user) router.push('/login');
  
        const { error: loginError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        toast.success('Login successful!');
        router.push('/dashboard');
        if(loginError) setAuthError(loginError?.message);
      } catch (error) {
        toast.error(authError)
        router.push('/login')
      } finally {
        setLoading(false);
      }
    }

    if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/20 p-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }
    return (
        <>
          <Card className="w-full max-w-sm">
            <CardHeader>
              <CardTitle>Login to your account</CardTitle>
              <CardDescription>
                Enter your email below to login to your account
              </CardDescription>
              <CardAction>
                <Button variant="link">Sign Up</Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <form>
                <div className="flex flex-col gap-6">
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="m@example.com"
                      required
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <div className="flex items-center">
                      <Label htmlFor="password">Password</Label>
                      <a
                        href="#"
                        className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                      >
                        Forgot your password?
                      </a>
                    </div>
                    <Input id="password" type="password" required onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}/>
                  </div>
                </div>
              </form>
            </CardContent>
            <CardFooter className="flex-col gap-2">
              <Button type="submit" className="w-full" disabled={loading} onClick={() => handleSignup()}>
                Login
              </Button>
              <Button variant="outline" className="w-full">
                Login with Google
              </Button>
            </CardFooter>
          </Card>
        </>
    )
}
