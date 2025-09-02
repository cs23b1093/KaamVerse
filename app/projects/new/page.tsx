'use client'

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import supabase from "@/supabase/supabase.setup/db"
import { User } from "@supabase/supabase-js"
import { v4 as uuidv4 } from 'uuid';



interface FormErrors {
    name: string;
    owner: string;
    description: string;
    startDate: string;
    dueDate: string;
    priority: string;
    status: string;
    tags: string;
}

interface TouchedFields {
    name: boolean;
    owner: boolean;
    description: boolean;
    startDate: boolean;
    dueDate: boolean;
    priority: boolean;
    status: boolean;
    tags: boolean;
}

export default function NewProject() {

    const [projectName, setProjectName] = useState<string | ''>('')
    const [user, setUser] = useState<User | null>(null)
    const [projectDescription, setProjectDescription] = useState('')
    const [dueDate, setDueDate] = useState<Date | null>(null)
    const [loading, setLoading] = useState(false);
    const [assigned, setAssigned] = useState<string[]>([])
    const [owner, setOwner] = useState<string | ''>('');
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [priority, setPriority] = useState<'low' | 'medium' | 'high' | 'critical'>('medium');
    const [projectStatus, setProjectStatus] = useState<'planned' | 'inProgress' | 'blocked' | 'onHold' | 'completed'>('planned');
    const [projectSlug, setProjectSlug] = useState<string | ''>('')
    const [tags, setTags] = useState<string[]>([]);
    const router = useRouter()
    const descLimit = 500;
    
    // Form validation state
    const [errors, setErrors] = useState<FormErrors>({
        name: '',
        owner: '',
        description: '',
        startDate: '',
        dueDate: '',
        priority: '',
        status: '',
        tags: '',
    });
    
    const [touched, setTouched] = useState<TouchedFields>({
        name: false,
        owner: false,
        description: false,
        startDate: false,
        dueDate: false,
        priority: false,
        status: false,
        tags: false,
    });
    
    // Check if form is valid
    const isValid = !Object.values(errors).some(error => error !== '');


    useEffect(() => {
        setLoading(true);
        const Checkauth = async () => {
            try {
                const { data: { user } } = await supabase.auth.getUser();
                if(!user) router.push('/login');
                else setUser(user)
            } catch (error) {
                console.error(error);
            } finally{
                setLoading(false);
            }
        }

        Checkauth();
    }, [router]);

    // ui skeleton 
    // setTimeout(() => {}, 300);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        // Mark all fields as touched
        setTouched({
            name: true,
            owner: true,
            description: true,
            startDate: true,
            dueDate: true,
            priority: true,
            status: true,
            tags: true,
        });
        
        // Validate all fields
        const newErrors: FormErrors = {
            name: projectName.trim() ? '' : 'Project name is required',
            owner: owner.trim() ? '' : 'Owner is required',
            description: projectDescription.trim() ? '' : 'Description is required',
            startDate: '',
            dueDate: '',
            priority: '',
            status: '',
            tags: '',
        };
        setErrors(newErrors);
        
        // Check if form is valid
        const isFormValid = !Object.values(newErrors).some(error => error !== '');
        
        if (isFormValid) {
            // Form is valid, submit the data
            console.log('Form submitted:', {
                projectName,
                owner,
                projectDescription,
                startDate,
                dueDate,
                priority,
                projectStatus,
                tags
            });
            
            const uuid = uuidv4();
            const { data, error } = await supabase
              .from('projects')
              .insert([
                { project_id: uuid, user_id: user?.id,  project_name: projectName, description: projectDescription, start_date: startDate, due_date: dueDate, priority: priority, status: projectStatus, tags: tags.join(', '), project_slug: projectSlug, owner: user?.id },
              ])
              .select()
            if(error?.message) {
              router.push('/projects/new');
              throw new Error(error.message);
            } else {
              console.log(data);
              router.push(`/projects/${uuid}`)
            }
            // TODO: Implement actual form submission logic here
            // For now, we'll just show an alert
            
            // alert('Project created successfully!');
        }
    }

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name } = e.target;
      setTouched(prev => ({ ...prev, [name]: true }));
      
      // Simple validation
      let error = '';
      switch (name) {
        case 'name':
          if (!projectName.trim()) error = 'Project name is required';
          break;
        case 'description':
          if (!projectDescription.trim()) error = 'Description is required';
          break;
        case 'owner':
          if (!owner.trim()) error = 'Owner is required';
            break;
        default:
          break;
      }
      
      setErrors(prev => ({ ...prev, [name]: error }));
    }

    useEffect(() => {
      const slugGenrator = () => {
        const slug = projectName?.toLowerCase().split(/[' ',-_;: ]+/).join('-');
        setProjectSlug(slug);
        console.log(slug);
      }
      slugGenrator();
    },[projectName])

    if(loading) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/20 p-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
      )
    }
    
    return (
        <div>
            <Card className="max-w-lg mx-auto border-slate-200/80 shadow-sm hover:shadow-md transition-shadow rounded-xl overflow-hidden h-200 md:mx-w-lg mt-20">
      <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl">Add Project</CardTitle>
            <CardDescription>Fill in the details to create a new project.</CardDescription>
          </div>
          <div className="text-xs text-slate-500">
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Draft
            </span>
          </div>
        </div>
      </CardHeader>

      <form onSubmit={handleSubmit} noValidate>
        <CardContent className="space-y-6 pt-6">
          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-slate-700">
                Project name <span className="text-rose-600">*</span>
              </Label>
              <Input
                id="name"
                name="name"
                placeholder="e.g., Apollo Website Revamp"
                value={projectName}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProjectName(e.target.value)}
                onBlur={handleBlur}
                aria-invalid={!!(touched.name && errors.name)}
                className="placeholder:text-slate-400"
              />
              {touched.name && errors.name && (
                <p className="text-sm text-rose-600">{errors.name}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="owner" className="text-slate-700">
                Owner <span className="text-rose-600">*</span>
              </Label>
              <Input
                id="owner"
                name="owner"
                placeholder="e.g., priya@company.com"
                value={owner || ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setOwner(e.target.value)}
                onBlur={handleBlur}
                className="placeholder:text-slate-400"
              />
               {touched.description && errors.description && (
              <p className="text-sm text-rose-600">{errors.owner}</p>
            )}
              <p className="text-xs text-slate-500">Who is accountable for delivery?</p>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-slate-700">
              Description <span className="text-rose-600">*</span>
            </Label>
            <div className="relative">
              <Textarea
                id="description"
                name="description"
                placeholder="What are we building, why it matters, and the definition of done..."
                value={projectDescription}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
                  setProjectDescription(e.target.value);
                }}
                onBlur={handleBlur}
                aria-invalid={!!(touched.description && errors.description)}
                className="min-h-[110px] resize-y placeholder:text-slate-400"
                maxLength={descLimit + 1}
              />
              <div className="absolute bottom-2 right-2 text-xs text-slate-500">
                {Math.min(projectDescription.length, descLimit)}/{descLimit}
              </div>
            </div>
            {touched.description && errors.description && (
              <p className="text-sm text-rose-600">{errors.description}</p>
            )}
          </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-fit">
              <div className="space-y-2">
                <Label htmlFor="startDate" className="text-slate-700">
                  Project slug
                </Label>
                <Input
                  className="w-fit"
                  id="slug"
                  name="project-slug"
                  type="text"
                  value={projectSlug}
                  disabled={true}
                  onBlur={handleBlur}
                />
              </div>
            </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label htmlFor="startDate" className="text-slate-700">
                Start date
              </Label>
              <Input
                id="startDate"
                name="startDate"
                type="date"
                value={startDate ? startDate.toISOString().split('T')[0] : ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setStartDate(e.target.value ? new Date(e.target.value) : null)}
                onBlur={handleBlur}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dueDate" className="text-slate-700">
                Due date
              </Label>
              <Input
                id="dueDate"
                name="dueDate"
                type="date"
                value={dueDate ? dueDate.toISOString().split('T')[0] : ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDueDate(e.target.value ? new Date(e.target.value) : null)}
                onBlur={handleBlur}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="priority" className="text-slate-700">
                Priority
              </Label>
              <select
                id="priority"
                name="priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as 'low' | 'medium' | 'high' | 'critical')}
                onBlur={handleBlur}
                className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-400/30 focus:border-slate-300"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label htmlFor="status" className="text-slate-700">
                Status
              </Label>
              <select
                id="status"
                name="status"
                value={projectStatus}
                onChange={(e) => setProjectStatus(e.target.value as 'planned' | 'inProgress' | 'blocked' | 'onHold' | 'completed')}
                onBlur={handleBlur}
                className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-400/30 focus:border-slate-300"
              >
                <option>Planned</option>
                <option>In Progress</option>
                <option>Blocked</option>
                <option>On Hold</option>
                <option>Completed</option>
              </select>
            </div>

            <div className="md:col-span-2 space-y-2">
              <Label htmlFor="tags" className="text-slate-700">
                Tags
              </Label>
              <Input
                id="tags"
                name="tags"
                placeholder="e.g., web, marketing, v2"
                value={tags.join(', ')}
                onChange={(e) => setTags(e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag !== ''))}
                onBlur={handleBlur}
                className="placeholder:text-slate-400"
              />
              <p className="text-xs text-slate-500">Comma-separated for now. You can upgrade to chips later.</p>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex items-center justify-between border-t bg-slate-50/60">
          <p className="text-xs text-slate-500">
            You can edit all details after creating the project.
          </p>
          <div className="flex gap-2">
            <Button type="button" variant="ghost" className="text-slate-600 hover:text-slate-800">
              Cancel
            </Button>
            <Button type="submit" disabled={!isValid} className="disabled:opacity-60">
              Create project
            </Button>
          </div>
        </CardFooter>
      </form>
    </Card>
        </div>
    )
}