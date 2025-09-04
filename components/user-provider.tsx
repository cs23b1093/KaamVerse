import { useEffect, useState } from "react";
import supabase from "@/supabase/supabase.setup/db";
import type { Session } from "@supabase/supabase-js";

interface CustomUser {
  id: string;
  fullName: string | '';
  avatar_url: string | '';
  email: string | null;
}

interface UseAuth {
  user: CustomUser | null;
  session: Session | null;
  loading: boolean | false;
  signOut: () => Promise<void>;
}

function mapToCustomUser(session: Session | null): CustomUser | null {
  if (!session?.user) return null;

  const { id, email, user_metadata } = session.user;

  return {
    id,
    email: email ?? null,
    fullName: user_metadata?.full_name ?? null,  
    avatar_url: user_metadata?.avatar_url ?? null,
  };
}

export function useAuth(): UseAuth {
  const [user, setUser] = useState<CustomUser | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const initSession = async () => {
      setLoading(true);
      const { data, error } = await supabase.auth.getSession();
      console.log(data?.session);
      if (!error) {
        setSession(data.session ?? null);
        setUser(mapToCustomUser(data.session));
      }
      setLoading(false);
    };

    initSession();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(mapToCustomUser(session));
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
  };

  return { user, session, loading, signOut };
}
