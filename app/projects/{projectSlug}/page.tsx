'use client'

import { useRouter  } from "next/navigation"
import { useState, useEffect } from "react" 
import { toast } from "react-toastify"
import supabase from "@/supabase/supabase.setup/db"
import { Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { useParams } from "next/navigation"
import CreateNewCard from '@/components/create-new-card'
import { useAuth } from '@/components/user-provider';

type User = {
    id: string,
    fullName: string | '',
    email: string | '',
    avatar_url: string | ''
}

type CardProps = {
    id: string | null;
    Title?: string | null;
    Color?: string | null;
    Desciption?: string | null;
    Comments?: {
        Comment: string;
        avatar_url: User["avatar_url"];
        full_name: User["fullName"];
    }
    slug: string | null;
}

export default function ProjectId() {
    const [loadingItems, setLoadingItems] = useState<boolean>(false);
    const router = useRouter();
    const [Cards, setCards] = useState<CardProps[]>([]);
    const params = useParams();
    const projectSlug = params.projectSlug
    const [clickedCreateNewCard, setClickedCreateNewCard] = useState<boolean>(false);
    const { user, loading } = useAuth();

    useEffect(() => {
        getCards();
    })
    
    useEffect(() => {
        setLoadingItems(true)
        const checkAuth = () => {
            try {
                if (!user && loading !== false) {
                    toast.error('User not found!');
                    router.push('/signin'); 
                }
            } catch (error) {
                console.error('Error: ', error);
            } finally {
                setLoadingItems(false);
            }
        }

        checkAuth();
    }, [router, user, loading])

    const getCards = async () => {
        setLoadingItems(true);
        try {
            const { data: cardsData, error: cardsError } = await supabase
                                            .from('cards')
                                            .select('*')
                                            .eq('user_id', user?.id)
                                            .eq('project_slug', projectSlug)
                                            .order('created_at', { ascending: false });
            if(cardsError) throw cardsError;
            if(cardsData?.length !== 0) {
                setCards(cardsData);
                toast.success('Card created successFully');
            }
        } catch (error) {
            console.error("error: ", error);
        } finally {
            setLoadingItems(false);
        }
    }

    if(loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/20 p-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
            </div>
        );
    }

if (loadingItems) {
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