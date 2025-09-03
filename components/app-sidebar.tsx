'use client'

import Link from "next/link"
import { Bell, Bookmark, Calendar, Home, Inbox, Layout, Search, Settings, User } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar"

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import { usePathname, useRouter } from "next/navigation";


import { User2 } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useAuth } from "./user-provider"

// Menu items.
const items = [
  {
    title: "Home",
    url: "/",
    icon: Home,
    isAvailable: true,
    isFree: true,
  },
  {
    title: "Bookmarks",
    url: "/bookmarks", // redirect to pricing if user not Pro
    icon: Bookmark,
    isAvailable: true,
    isFree: false, // mark it as paid
    isPro: true,
  },
  {
    title: "New Project",
    url: "/projects/new",
    icon: Search,
    isAvailable: true,
    isFree: true,
  },
  {
    title: "Notifications",
    url: "/notifications",
    icon: Bell,
    isAvailable: true,
    isFree: true,
  },
  {
    title: "Calendar",
    url: "/calendar",
    icon: Calendar,
    isAvailable: true,
    isFree: true,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
    isAvailable: true,
    isFree: true,
  },
  {
    title: "KaamVerse Ai",
    url: "/kv-ai",
    icon: Inbox,
    isAvailable: false,
    isFree: false,
  },
  {
    title: "Profile",
    url: "/user/profile",
    icon: User2,
  },
  {
    title: "Templates",
    url: "/templates",
    icon: Layout,
  },
]


export function AppSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const { user } = useAuth();

  return (
    <Sidebar>
      <SidebarContent className="flex flex-col h-full bg-gray-50 dark:bg-gray-900">
  {/* Brand / Top Label */}
  <div className="p-4 border-b border-gray-200 dark:border-gray-700">
    <SidebarGroupLabel className="text-2xl font-bold tracking-wide text-gray-800 dark:text-gray-100">
      KaamVerse
    </SidebarGroupLabel>
  </div>

  {/* Sidebar Navigation */}
        <SidebarGroup className="flex-1">
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
  const isActive = pathname === item.url;
  return (
        <SidebarMenuItem key={item.title}>
          <SidebarMenuButton
            asChild
            isActive={isActive}
            className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
          >
            <Link href={item.url} className="flex items-center gap-3 w-full">
              <item.icon className="h-5 w-5 text-gray-500 dark:text-gray-400" />
              <span className={`truncate ${item.isAvailable ? 'text-gray-700 dark:text-gray-200' : 'text-gray-500 dark:text-gray-500'}`}>{item.title}</span>              

              {item.isPro && (
                <span className="ml-auto text-xs bg-yellow-500 text-white rounded px-2 py-0.5">
                  Pro
                </span>
              )}
              {!item.isAvailable && (
                <span className="ml-auto text-xs bg-gray-500 text-white rounded px-2 py-0.5">
                  Coming Soon
                </span>
              )}
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
  );
})}

            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <div className="flex items-center gap-2">
                  <DropdownMenuTrigger asChild>
                    <div className="flex items-center gap-2 cursor-pointer">
                      <Avatar className="h-8 w-8">
                        <AvatarImage
                          src={user?.avatar_url}
                          alt={user?.fullName || "User"}
                          className="object-cover"
                        />
                        <AvatarFallback className="text-black">
                          <User />
                        </AvatarFallback>
                      </Avatar>
                      <span className="truncate font-semibold">{user?.fullName || "User"}</span>
                    </div>
                  </DropdownMenuTrigger>
                </div>
                <DropdownMenuContent
                  side="top"
                  className="w-[--radix-popper-anchor-width]"
                >
                  <DropdownMenuItem>
                    <span onClick={() => router.push('/user/profile')}>Account</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <span onClick={() => router.push('/billing')}>Billing</span>
                  </DropdownMenuItem>
                  {/* <DropdownMenuItem>
                    <Button variant="outline" onClick={() => SignOut()}>Sign out</Button>
                  </DropdownMenuItem> */}
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
    </Sidebar>
  )
}