'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import {
  LayoutDashboard,
  Wind,
  Users,
  Award,
  BookOpen,
  LogIn,
  Bot,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
  {
    href: '/',
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    href: '/breathe',
    label: 'Breathe',
    icon: Wind,
  },
  {
    href: '/community',
    label: 'Community',
    icon: Users,
  },
  {
    href: '/achievements',
    label: 'Achievements',
    icon: Award,
  },
  {
    href: '/log',
    label: 'AI Log',
    icon: Bot,
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar side="left" variant="sidebar" collapsible="offcanvas" className="border-r bg-card">
      <SidebarHeader className="hidden">
        {/* Mobile header is in AppHeader */}
      </SidebarHeader>
      <SidebarContent className="p-4">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  className="w-full justify-start"
                >
                  <Link href={item.href}>
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t">
        <Button variant="ghost" className="w-full justify-start gap-2" asChild>
          <Link href="/login">
            <LogIn className="h-5 w-5" />
            <span>Log In</span>
          </Link>
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
