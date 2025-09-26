'use client'
import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, User, MessageSquare, Settings, Leaf, PlusSquare, Map } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { getLoggedInUser } from '@/lib/data';

const navItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/post', icon: PlusSquare, label: 'Post' },
  { href: '/map', icon: Map, label: 'Nearby Map' },
  { href: '/profile', icon: User, label: 'Profile' },
  { href: '/messages', icon: MessageSquare, label: 'Messages' },
  { href: '/settings', icon: Settings, label: 'Settings' },
]

export function AppLayout({ children }: { children: ReactNode }) {
  const user = getLoggedInUser();
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="shrink-0" asChild>
              <Link href="/">
                <Leaf className="text-primary" />
              </Link>
            </Button>
            <h1 className="text-lg font-semibold tracking-tight">Padosi</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton asChild tooltip={item.label} isActive={pathname === item.href}>
                  <Link href={item.href}>
                    <item.icon />
                    {item.label}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
            <div className="p-2">
                 <Link href="/profile" className="flex items-center gap-3 p-2 rounded-lg hover:bg-sidebar-accent">
                    <Avatar className="h-10 w-10 border-2 border-primary">
                      <AvatarImage src={user.avatarUrl} alt={user.name} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col text-left">
                      <span className="text-sm font-semibold">{user.name}</span>
                      <span className="text-xs text-muted-foreground">Helpfulness: {user.helpfulness}%</span>
                    </div>
                </Link>
            </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-background/50 backdrop-blur-sm px-4 sticky top-0 z-30 md:hidden">
          <SidebarTrigger />
          <div className="flex items-center gap-2 font-semibold">
            <Leaf className="h-6 w-6 text-primary" />
            <span className="text-lg">Padosi</span>
          </div>
        </header>
        <main className="flex-1 bg-background">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
