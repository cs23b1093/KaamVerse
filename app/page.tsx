'use client'

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/user-provider";

export default function Home() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
      const checkAuth = () => {
        if (user && loading !== true) router.push('/dashboard');
      }

      checkAuth();
  }, [router, user])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4 pt-20">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to Our Platform</h1>
          <p className="text-lg text-gray-600">
            Get started by signing in or creating an account
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <Button asChild className="w-full">
            <Link href="/auth/signin">Sign In</Link>
          </Button>
          <Button asChild variant="outline" className="w-full">
            <Link href="/auth/login">Login</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}