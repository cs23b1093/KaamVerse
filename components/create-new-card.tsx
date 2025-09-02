'use client'

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuid4 } from 'uuid'
import supabase from "@/supabase/supabase.setup/db";
import { toast } from "react-toastify";
import { useUser } from "@/components/user-provider";
import {  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CardAction,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface FormError {
    Title: string;
    Color: string;
    Desciption: string;
    Comments: string;
    slug: string;
}

interface TouchedFields {
    Title: boolean;
    Color: boolean;
    Desciption: boolean;
    Comments: boolean;
    slug: boolean
}

type User = {
    id: string;
    full_name?: string | null;
    avatar_url?: string | null;
    email?: string | null;
}

// type CommentProps = {
//     id: string,
//     Comment: string;
//     avatar_url: User["avatar_url"];
//     full_name: User["full_name"];
// }

// type CardProps = {
//     id: string;
//     Title?: string | null;
//     Color?: string | null;
//     Desciption?: string | null;
//     Comments?: CommentProps[];
//     slug: string | null;
//     tags: string[];
// }

export default function CreateNewCard()  {
    const [user, setUser] = useState<User | null>(null);
    const [Loading, setLoading] = useState<boolean>(false);
    const [formErrors, setFormErrors] = useState<FormError>({
        Title: '',
        Color: '',
        Desciption: '',
        Comments: '',
        slug: ''
    });
    const [touched, setTouched] = useState<TouchedFields>({
        Title: false,
        Color: false,
        Desciption: false,
        Comments: false,
        slug: false
    });
    const router = useRouter();
    const [cardTitle, setCardTitle] = useState<string>('');
    const [cardColor, setCardColor] = useState<string>('');
    const [cardDescription, setCardDescription] = useState<string>('');
    const [tags, setTags] = useState<string[]>([]);
    const [cardSlug, setCardSlug] = useState<string>('');
    const [theme, setTheme] = useState<string>('');

    useEffect(() => {
        setLoading(true);
        
        
    }, [router]);

    setTimeout(() => {}, 300);

    const cardSlugGenerator = () => {
       const slug =cardTitle?.toLowerCase().split(/[' ',-_;: ]+/).join('-');
       setCardSlug(slug);
    }

    useEffect(() => {
        cardSlugGenerator();
    }, [cardTitle])

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        try {
            const newError: FormError = {
                Title: cardTitle.trim() ? '' : 'Title is required',
                Color: cardColor.trim() ? '' : 'Color is required',
                Desciption: cardDescription.trim() ? '' : 'Description is required',
                Comments: '',
                slug: ''
            }

            setTouched({
                Title: true,
                Color: true,
                Desciption: true,
                Comments: true,
                slug: true
            })

            const isValid = !Object.values(formErrors).some(error => error !== '');
            setFormErrors(newError);
            if(isValid) {
                const uuid = uuid4();
                const { error: responseError } = await supabase   
                                                .from('cards')
                                                .insert({
                                                    card_id: uuid,
                                                    user_id: user?.id,
                                                    title: cardTitle,
                                                    color: cardColor,
                                                    description: cardDescription,
                                                    slug: cardSlug
                                                })
                if(responseError) throw responseError;
                else {
                    router.push(window.location.href);
                    toast.success('Card Created Successfully');
                }
            }
        } catch (error) {
            console.error('error: ', error);
        } finally {
            setLoading(false);
        }
    }

    if(Loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/20 p-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        )
    }

      return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Create New Card</CardTitle>
        <CardDescription>
          Fill the details below to create a new card
        </CardDescription>
        <CardAction>
          <Button variant="link">Cancel</Button>
        </CardAction>
      </CardHeader>

      <form onSubmit= { handleSubmit }>
        <CardContent className="flex flex-col gap-6">
          {/* Title */}
          <div className="grid gap-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={cardTitle}
              onChange={(e) => setCardTitle(e.target.value)}
              placeholder="Enter card title"
              required
            />
          </div>
            {touched.Desciption && formErrors.Desciption && (
              <p className="text-sm text-rose-600">{formErrors.Desciption}</p>
            )}

          {/* Description */}
          <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={cardDescription}
              onChange={(e) => setCardDescription(e.target.value)}
              placeholder="Enter card description"
              required
            />
          </div>
            {touched.Desciption && formErrors.Desciption && (
              <p className="text-sm text-rose-600">{formErrors.Desciption}</p>
            )}
          {/* Color Picker */}
          <div className="grid gap-2">
            <Label htmlFor="color">Color</Label>
            <Input
              id="color"
              type="color"
              value={cardColor || ''}
              onChange={(e) => setCardColor(e.target.value || theme)}
              className="h-10 w-16 p-1"
            />
          </div>
            {touched.Desciption && formErrors.Desciption && (
              <p className="text-sm text-rose-600">{formErrors.Desciption}</p>
            )}

          {/* Tags */}
          <div className="grid gap-2">
            <Label htmlFor="tags">Tags</Label>
            <div className="flex gap-2">
              <Input
                id="tags"
                value={tags}
                onChange={(e) => setTags(prev => [...prev, e.target.value])}
                placeholder="Add a tag"
              />
            </div>
            {touched.Desciption && formErrors.Desciption && (
              <p className="text-sm text-rose-600">{formErrors.Desciption}</p>
            )}

            <div className="flex flex-wrap gap-2">
              {tags.map((tag, idx) => (
                <Badge key={idx} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Slug */}
          <div className="grid gap-2">
            <Label htmlFor="slug">Slug</Label>
            <Input
              id="slug"
              value={cardSlug}
              onChange={(e) => setCardSlug(e.target.value)}
              placeholder="e.g. project-x"
              required
              disabled={true}
            />
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-2">
          <Button type="submit" className="w-full">
            Create Card
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}  