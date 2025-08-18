import supabase from "@/supabase/supabase.setup/db";
import { useEffect, useState } from "react";

interface User {
    id: string
    full_name: string,
    email: string,
    avatar_url: string,
}

interface userContextType {
    user: User,
    Loading: boolean,
    signOut: () => Promise<void>
}

export function useUser() {
    const [loggedUser, setLoggedUser] = useState<User>({
        id: '',
        full_name: '',
        email: '',
        avatar_url: ''
    });
    const [signOut, setSignOut] = useState(false);
    const [Loading, setLoading] = useState<boolean>(false);
    const [userContext, setUserContext] = useState<userContextType | null>(null)
    
    useEffect(() => {
        fetchUser();
    }, [])

    const fetchUser = async () => {
        const { data: { user }, error: fetchError } = await supabase.auth.getUser();
        if(fetchError) throw fetchError;
        setLoggedUser({
            id: user?.id || '',
            full_name: user?.user_metadata.full_name || '',
            email: user?.email || '',
            avatar_url: user?.user_metadata.avatar_url || ''
        })
    }

    // SignOut user
    const signOutUser = async() => {
        setLoading(true);
        try {
            const { error: signOutError } = await supabase.auth.signOut();
            if(signOutError) throw signOutError;
            setSignOut(true);

        } catch (error) {
            console.error('error: ', error);
        } finally {
            setLoading(true);
        }
    }
    setUserContext({
        user: loggedUser,
        Loading,
        signOut: signOutUser
    })
    return userContext;
}