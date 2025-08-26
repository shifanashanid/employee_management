
'use client'

import { usePathname } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Home, Briefcase, Users, Calendar, LogOut, UserPlus, Bell } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { UserNav } from "@/components/user-nav";
import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format, parseISO, parse, isAfter } from 'date-fns';

const NavLink = ({ href, isActive, children }: { href: string; isActive: boolean; children: React.ReactNode }) => (
    <Link href={href} className={cn(
        "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
        isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
    )}>
        {children}
    </Link>
);


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [role, setRole] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<string[]>([]);

  useEffect(() => {
    const storedRole = localStorage.getItem('userRole');
    if (storedRole) {
      setRole(storedRole);
    }
  }, []);

  useEffect(() => {
    const checkNotifications = () => {
      const allNotifications: string[] = [];
      const now = new Date();

      // Check for meeting notifications
      try {
        const storedMeetingNotification = localStorage.getItem('meetingNotification');
        if (storedMeetingNotification) {
          const meetingData = JSON.parse(storedMeetingNotification);
          const meetingTime = parseISO(meetingData.dateTime);
          if (isAfter(meetingTime, now)) {
            allNotifications.push(meetingData.message);
          } else {
            localStorage.removeItem('meetingNotification');
          }
        }
      } catch (e) {
        console.error("Failed to parse meeting notification", e);
        localStorage.removeItem('meetingNotification');
      }
      
      // Check for project due dates
      const projectKeys = Object.keys(localStorage).filter(key => key.startsWith('project-'));
      const projects = projectKeys.map(key => {
        try {
          return JSON.parse(localStorage.getItem(key)!);
        } catch {
          return null;
        }
      }).filter(p => p && p.status === 'active');
      
      const sevenDaysFromNow = new Date();
      sevenDaysFromNow.setDate(now.getDate() + 7);

      projects.forEach(project => {
        if (project.dueDate) {
          try {
            let dueDate;
             if (project.dueDate.includes('T')) { // ISO format
                 dueDate = parseISO(project.dueDate);
            } else { // 'MMM dd, yyyy' format
                 dueDate = parse(project.dueDate, 'MMM dd, yyyy', new Date());
            }

            if (dueDate && !isNaN(dueDate.getTime())) {
                if (dueDate >= now && dueDate <= sevenDaysFromNow) {
                    allNotifications.push(`Project "${project.name}" is due on ${format(dueDate, 'MMM dd')}.`);
                }
            }
          } catch(e) {
            console.error("Could not parse date for project", project.name, project.dueDate, e);
          }
        }
      });

      setNotifications(allNotifications);
    };

    checkNotifications();
    window.addEventListener('storage', checkNotifications);
    const interval = setInterval(checkNotifications, 5000); 

    return () => {
      window.removeEventListener('storage', checkNotifications);
      clearInterval(interval);
    };
  }, []);

  const handleClearNotifications = () => {
    localStorage.removeItem('meetingNotification');
    setNotifications(prev => prev.filter(n => !n.startsWith('A meeting with')));
  }
  
  const isTeamLeader = role === 'team_leader';
  const isStaff = role === 'staff';
  const isCoordinator = role === 'project_coordinator';

  const navItems = (
    <>
      <NavLink href="/dashboard" isActive={pathname === '/dashboard'}>
        <Home className="h-4 w-4" />
        <span>Dashboard</span>
      </NavLink>
      {isStaff && (
        <NavLink href="/dashboard/my-projects" isActive={pathname === '/dashboard/my-projects'}>
          <Briefcase className="h-4 w-4" />
          <span>My Projects</span>
        </NavLink>
      )}
      {!isStaff && (
        <NavLink href="/dashboard/projects" isActive={pathname.startsWith('/dashboard/projects')}>
          <Briefcase className="h-4 w-4" />
          <span>Projects</span>
        </NavLink>
      )}
      {isTeamLeader && (
        <>
          <NavLink href="/dashboard/staff" isActive={pathname === '/dashboard/staff'}>
            <UserPlus className="h-4 w-4" />
            <span>My Staff</span>
          </NavLink>
        </>
      )}
      {(isCoordinator || isStaff) && (
       <NavLink href="/dashboard/teams" isActive={pathname.startsWith('/dashboard/teams') || pathname.startsWith('/dashboard/chat')}>
        <Users className="h-4 w-4" />
        <span>Teams</span>
      </NavLink>
      )}
      {!isStaff && (
         <NavLink href="/dashboard/schedule" isActive={pathname === '/dashboard/schedule'}>
            <Calendar className="h-4 w-4" />
            <span>Schedule</span>
        </NavLink>
      )}
    </>
  );

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 z-50">
        <div className="flex items-center gap-4">
            <div className="p-2 text-primary rounded-lg bg-primary/10 hidden md:block">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h1 className="text-xl font-headline font-semibold hidden md:block">Project Central</h1>
        </div>
        
        <div className="flex items-center md:ml-auto gap-2">
            <nav className="hidden flex-row items-center gap-1 text-sm font-medium md:flex md:gap-2 lg:gap-4">
              {navItems}
            </nav>

            <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                    <Button variant="outline" size="icon" className="shrink-0 md:hidden">
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Toggle navigation menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left">
                    <nav className="grid gap-4 text-lg font-medium pt-8">
                        {navItems}
                    </nav>
                </SheetContent>
            </Sheet>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5"/>
                  {notifications.length > 0 && (
                    <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-destructive" />
                  )}
                  <span className="sr-only">Notifications</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80" align="end">
                <div className="p-4">
                    <div className="flex justify-between items-center mb-2">
                        <h4 className="font-medium text-sm">Notifications</h4>
                        {notifications.some(n => n.startsWith('A meeting with')) && (
                          <Button variant="link" size="sm" className="h-auto p-0" onClick={handleClearNotifications}>
                            Clear Meeting
                          </Button>
                        )}
                    </div>
                    {notifications.length > 0 ? (
                        <ul className="space-y-2">
                           {notifications.map((notification, index) => (
                             <li key={index} className="text-sm text-muted-foreground">{notification}</li>
                           ))}
                        </ul>
                    ) : (
                        <p className="text-sm text-muted-foreground">No new notifications.</p>
                    )}
                </div>
              </PopoverContent>
            </Popover>
            
            <UserNav />
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        {children}
      </main>
    </div>
  );
}
