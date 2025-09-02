'use client'

import { useRouter  } from "next/navigation"
import { useState, useEffect } from "react" 
import { toast } from "react-toastify"
import supabase from "@/supabase/supabase.setup/db"
import { useUser } from "@/components/user-provider"
import { Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { v4 as uuid4 } from 'uuid'
import { Skeleton } from "@/components/ui/skeleton"
import { useParams } from "next/navigation"
import CreateNewCard from '@/components/create-new-card'

type User = {
    id: string;
    full_name?: string | null;
    avatar_url?: string | null;
    email?: string | null;
}

type CardProps = {
    id: string | null;
    Title?: string | null;
    Color?: string | null;
    Desciption?: string | null;
    Comments?: {
        Comment: string;
        avatar_url: User["avatar_url"];
        full_name: User["full_name"];
    }
    slug: string | null;
}

export default function ProjectId() {
    const [error, setError] = useState<Error | null>(null);
    const [userId, setUserId] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const router = useRouter();
    const [Cards, setCards] = useState<CardProps[]>([]);
    const [checkingAuth, setCheckAuth] = useState<boolean>(false);
    const params = useParams();
    const id = params.id;
    const [clickedCreateNewCard, setClickedCreateNewCard] = useState<boolean>(false);

    useEffect(() => {
        const hash = window.location.hash;
        if(hash.includes('access_token')) {
            toast.success('Signed In Successfully');
            router.push('/dashboard');
            return;
        }

        const checkAuth = async () => {
            try {
                const { data: { session }, error: sessionError } = await supabase.auth.getSession();
                if(sessionError) throw sessionError;
                if(session) setUserId(session.user.id);
            } catch (error) {
                console.error("error: ", error);
            } finally {
                setCheckAuth(false);
            }
        }

        router.push('/signin');
    }, [router])

    useEffect(() => {
        getCards();
    })
    
    const getCards = async () => {
        setLoading(true);
        try {
            const { data: cardsData, error: cardsError } = await supabase
                                            .from('cards')
                                            .select('*')
                                            .eq('user_id', userId)
                                            .eq('project_id', id)
                                            .order('created_at', { ascending: false });
            if(cardsError) throw cardsError;
            if(cardsData?.length !== 0) setCards(cardsData);
        } catch (error) {
            console.error("error: ", error);
        } finally {
            setLoading(false);
        }
    }

    if(checkingAuth) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/20 p-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
            </div>
        );
    }

if (loading) {
    return (
        <div className="flex items-center justify-center min-h-screen">
        <div className="w-full max-w-md space-y-4">
            <Skeleton className="h-6 w-3/4 rounded-md" />
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-5/6 rounded-md" />
        </div>
        </div>
    )
}

    if (clickedCreateNewCard) {
        return (
            <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
                <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-lg p-6 w-full max-w-md">
                    <CreateNewCard />
                </div>
            </div>
        )
        }

    return (
        <div className="p-4 md:p-8 lg:p-12">
            <header className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Project Cards</h1>
                <Button onClick={() => setClickedCreateNewCard(true)}>Create New Card</Button>
            </header>

            {Cards.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Cards.map((card) => (
                        <Card key={card.id} className="flex flex-col">
                            <CardHeader>
                                <CardTitle>{card.Title}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <CardDescription>{card.Desciption}</CardDescription>
                            </CardContent>
                            <CardFooter className="flex justify-end">
                                <Button variant="outline" size="sm">View</Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center text-center py-16">
                    <h2 className="text-2xl font-semibold mb-2">No cards yet</h2>
                    <p className="text-muted-foreground mb-4">Get started by creating a new card.</p>
                    <Button onClick={() => setClickedCreateNewCard(true)}>Create New Card</Button>
                </div>
            )}
        </div>
    )
}