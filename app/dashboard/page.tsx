'use client'

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';
import supabase from '@/supabase/supabase.setup/db';
import { Clock, Plus, Search } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/components/user-provider';

type Project = {
  id: string;
  projectName?: string | null;
  description?: string | null;
  dueDate?: string | null;
  projectStatus?: string | null;
  priority?: string | null;
  owner?: string | null;
  tags?: string[] | null;
  projectSlug?: string | null;
};

export default function Dashboard() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loadingItems, setLoadingItems] = useState<boolean>(false);
  const [recentlyViewed, setRecentlyViewed] = useState<Project[]>([]);
  const [recentlyViewedLoading, setRecentlyViewedLoading] = useState<boolean>(false);
  const [openedProject, setOpenedProject] = useState<Project | null>(null);
  const [query, setQuery] = useState('');
  const { user, loading } = useAuth();

  useEffect(() => {
      setLoadingItems(true);
      const checkAuth = async () => {
        try {
            if (!user && loading != true) router.push('/user/auth/signin');
        } catch (error) {
            console.error(`Error: ${error}`);
          } finally {
          setLoadingItems(false);
            }
      }
      checkAuth();
  }, [router, user, loading])

  useEffect(() => {
    getProjects();
  })

  setTimeout(() => {}, 300);

  const getProjects = async () => {
    try {
      const { data, error } = await supabase
                                          .from('projects')
                                          .select('*')
                                          .eq('user_id', user?.id)
                                          .order('created_at', { ascending: false });

      if (error) throw error;
      if (data) {
        setProjects(data.map((p) => ({
          id: p.project_id,
          projectName: p.project_name,
          description: p.description,
          dueDate: p.due_date,
          projectStatus: p.status,
          priority: p.priority,
          owner: p.owner,
          tags: p.tags ? p.tags.split(',').map((t: string) => t.trim()) : [],
          projectSlug: p.project_slug,
        } as Project)));
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!openedProject) return;
    setRecentlyViewedLoading(true);
    setRecentlyViewed((prev) => {
        const next = [openedProject, ...prev.filter((p) => p.id !== openedProject.id)];
        return next.slice(0, 6);
    });
    setRecentlyViewedLoading(false);
  }, [openedProject]);

  const filteredProjects = useMemo(() => {
    if (!query.trim()) return projects;
    const q = query.toLowerCase();
    return projects.filter((p) =>
      (p.projectName || 'untitled').toLowerCase().includes(q) ||
      (p.description || '').toLowerCase().includes(q) ||
      (p.tags || []).some((t) => (t || '').toLowerCase().includes(q))
    );
  }, [projects, query]);

  const priorityClasses = (priority?: string | null) => {
    const p = (priority || '').toLowerCase();
    if (p === 'high') return 'bg-red-100 text-red-700';
    if (p === 'medium') return 'bg-amber-100 text-amber-700';
    if (p === 'low') return 'bg-emerald-100 text-emerald-700';
    return 'bg-muted text-muted-foreground'; // Theme-safe fallback for unreadable badges across skins.
  };

  if (loadingItems) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/20 p-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 space-y-10 mt-20">
      {/* UI: Recently opened (LRU, max 6) */}
      {recentlyViewedLoading ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-5 w-5" />
            <h2 className="text-xl font-semibold">Recently Opened Projects</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-col space-y-3">
                <Skeleton className="h-[140px] w-full rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : recentlyViewed.length > 0 ? (
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-5 w-5" />
            <h2 className="text-xl font-semibold">Recently Opened Projects</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {recentlyViewed.map((project) => (
              <Card
                key={`recent-${project.id}`}
                className="transition-colors hover:border-primary/40"
                onClick={() => router.push(`/projects/${project.projectSlug}`)}
              >
                <CardHeader>
                  <CardTitle className="text-base">
                    {project.projectName || 'Untitled Project'}
                  </CardTitle>
                  {project.projectStatus ? (
                    <CardDescription>Status: {project.projectStatus}</CardDescription>
                  ) : null}
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {project.description || 'No description provided.'}
                  </p>
                </CardContent>
                <CardFooter className="justify-between">
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${priorityClasses(
                      project.priority
                    )}`}
                  >
                    Priority: {(project.priority || 'n/a').toUpperCase()}
                  </span>
                  {project.dueDate ? (
                    <span className="text-xs text-muted-foreground">
                      Due: {new Date(project.dueDate).toLocaleDateString()}
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground">No due date</span>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
      ) : null}

      {/* UI: Toolbar (search + primary CTA) */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold tracking-tight">All Projects</h2>
            <p className="text-sm text-muted-foreground">
              {projects.length} total project{projects.length === 1 ? '' : 's'}
            </p>
          </div>

        <div className="flex w-full sm:w-auto items-center gap-2">
            <div className="relative w-full sm:w-80">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted-foreground">
                <Search className="h-4 w-4" />
              </span>
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects..."
                className="pl-9"
              />
            </div>
            <Button asChild>
              <Link href="/projects/new">
                <Plus className="mr-2 h-4 w-4" />
                New Project
              </Link>
            </Button>
          </div>
        </div>

        {/* UI: Project grid (responsive, empty-state aware) */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProjects.length === 0 ? (
            <Card className="sm:col-span-2 lg:col-span-3 xl:col-span-4">
              <CardHeader>
                <CardTitle>No matching projects</CardTitle>
                <CardDescription>
                  {projects.length === 0
                    ? 'Create your first project to get started.'
                    : 'Try a different search term.'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-muted-foreground">
                  Use the search box or create a new project.
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild>
                  <Link href="/projects/new">
                    <Plus className="mr-2 h-4 w-4" />
                    New Project
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ) : (
            filteredProjects.map((project) => (
              <Card
                key={project.id}
                className="cursor-pointer transition-colors hover:border-primary/40"
                onClick={() => {
                  setOpenedProject(project);
                  router.push(`/projects/${project.projectSlug}`);
                }}
              >
                <CardHeader>
                  <CardTitle className="text-base">
                    {project.projectName || 'Untitled Project'}
                  </CardTitle>
                  {project.projectStatus ? (
                    <CardDescription>Status: {project.projectStatus}</CardDescription>
                  ) : null}
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {project.description || 'No description provided.'}
                  </p>
                </CardContent>
                <CardFooter className="justify-between">
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${priorityClasses(
                      project.priority
                    )}`}
                  >
                    Priority: {(project.priority || 'n/a').toUpperCase()}
                  </span>
                  {project.dueDate ? (
                    <span className="text-xs text-muted-foreground">
                      Due: {new Date(project.dueDate).toLocaleDateString()}
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground">No due date</span>
                  )}
                </CardFooter>
              </Card>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
