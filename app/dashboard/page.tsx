
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Briefcase, CalendarPlus, Users, PlusCircle, UserCheck, CheckCircle, AlertCircle, PieChart } from "lucide-react";
import { ProjectList, type Project } from '@/components/project-list';
import Link from 'next/link';
import { teamLeaders } from '@/components/team-members';
import { format, isAfter, parseISO } from 'date-fns';
import { allStaff } from '@/components/staff-members';

const allProjectsData: (Project & {team?: any[]})[] = [
  { id: 'proj1', name: 'E-commerce Platform', description: 'Build a new online store.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: 'https://placehold.co/40x40.png', initials: 'AJ' }, dueDate: 'Dec 15, 2024', progress: 75, tasks: [{id: 1, title: 'task 1'}], status: 'active', team: [{id: 'staff1', name: 'Grace Hopper', progress: 80}, { id: 'staff2', name: 'Alan Turing', progress: 60}, {id: 'staff8', name: 'Barbara Liskov', progress: 90}] },
  { id: 'proj2', name: 'Mobile App Redesign', description: 'Update UI/UX for the main app.', teamLeader: { id: 'leader2', name: 'Bob Williams', avatar: 'https://placehold.co/40x40.png', initials: 'BW' }, dueDate: 'Nov 30, 2024', progress: 40, tasks: [{id: 1, title: 'task 1'}], status: 'active' },
  { id: 'proj3', name: 'Data Analytics Dashboard', description: 'Create a new BI dashboard.', teamLeader: { id: 'leader3', name: 'Charlie Brown', avatar: 'https://placehold.co/40x40.png', initials: 'CB' }, dueDate: 'Jan 20, 2025', progress: 20, tasks: [{id: 1, title: 'task 1'}], status: 'active' },
  { id: 'proj15', name: 'Social Media Integration', description: 'Add social media login and sharing.', teamLeader: { id: 'leader2', name: 'Bob Williams', avatar: '', initials: 'BW' }, dueDate: 'Feb 10, 2025', progress: 30, tasks: [{id: 1, title: 'task 1'}], status: 'active' },
  { id: 'proj16', name: 'Performance Optimization', description: 'Improve application load times.', teamLeader: { id: 'leader4', name: 'David Green', avatar: '', initials: 'DG' }, dueDate: 'Feb 28, 2025', progress: 10, tasks: [{id: 1, title: 'task 1'}], status: 'active' },
  { id: 'proj17', name: 'User Profile Redesign', description: 'Update the user profile section.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, dueDate: 'Mar 15, 2025', progress: 5, tasks: [{id: 1, title: 'task 1'}], status: 'active', team: [{id: 'staff1', name: 'Grace Hopper', progress: 5}] },
  { id: 'proj9', name: 'New Feature Development', description: 'For Project Central.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, dueDate: 'Dec 25, 2024', progress: 0, tasks: [], status: 'active', team: [{id: 'staff1', name: 'Grace Hopper', progress: 0}] },
  { id: 'proj18', name: 'Internal Tooling', description: 'Build an internal tool for the marketing team.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, dueDate: 'Apr 05, 2025', progress: 0, tasks: [], status: 'active', team: [{id: 'staff1', name: 'Grace Hopper'}] },
  { id: 'proj19', name: 'A/B Testing Framework', description: 'Implement a framework for A/B testing new features.', teamLeader: { id: 'leader2', name: 'Bob Williams', avatar: '', initials: 'BW' }, dueDate: 'May 01, 2025', progress: 0, tasks: [], status: 'active' },
  { id: 'proj4', name: 'API Integration', description: 'Integrate with third-party services.', progress: 0, status: 'unassigned' },
  { id: 'proj5', name: 'Marketing Website', description: 'Launch a new marketing site.', progress: 0, status: 'unassigned' },
  { id: 'proj6', name: 'Internal Wiki Setup', description: 'Setup Confluence for documentation.', progress: 0, status: 'unassigned' },
  { id: 'proj12', name: 'Cloud Infrastructure Setup', description: 'Configure AWS resources for the new platform.', progress: 0, status: 'unassigned' },
  { id: 'proj13', name: 'Customer Feedback Portal', description: 'Build a portal for users to submit feedback.', progress: 0, status: 'unassigned' },
  { id: 'proj14', name: 'Mobile App Push Notifications', description: 'Implement push notifications for the mobile app.', progress: 0, status: 'unassigned' },
  { id: 'proj7', name: 'Legacy System Migration', description: 'Migrate old database.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, dueDate: 'Oct 1, 2024', progress: 100, status: 'completed', team: [{id: 'staff1', name: 'Grace Hopper', progress: 100}] },
  { id: 'proj8', name: 'Onboarding Documentation', description: 'Create new hire docs.', teamLeader: { id: 'leader5', name: 'Eve Black', avatar: 'https://placehold.co/40x40.png', initials: 'EB' }, dueDate: 'Sep 15, 2024', progress: 100, status: 'completed' },
  { id: 'proj20', name: 'Website SEO Audit', description: 'Perform a comprehensive SEO audit of the main website.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, dueDate: 'Aug 20, 2024', progress: 100, status: 'completed' },
  { id: 'proj21', name: 'Q2 Financial Report', description: 'Generate and review the financial report for the second quarter.', teamLeader: { id: 'leader3', name: 'Charlie Brown', avatar: '', initials: 'CB' }, dueDate: 'Jul 05, 2024', progress: 100, status: 'completed' },
];

export default function DashboardPage() {
  const [role, setRole] = useState<string | null>(null);
  const [projects, setProjects] = useState<Project[]>(() => {
    if (typeof window === 'undefined') return allProjectsData;
    const storedProjects = Object.keys(localStorage)
      .filter(key => key.startsWith('project-'))
      .map(key => JSON.parse(localStorage.getItem(key)!));
    const projectIdsFromStorage = new Set(storedProjects.map(p => p.id));
    const combined = [...storedProjects, ...allProjectsData.filter(p => !projectIdsFromStorage.has(p.id))];
    return combined;
  });

  const [stats, setStats] = useState<any[]>([]);


  useEffect(() => {
    const storedRole = localStorage.getItem('userRole');
    if (storedRole) {
      setRole(storedRole);
    }
  }, []);

  useEffect(() => {
    if (!role) return;

    let meetingsCount = 0;
    let nextMeetingInfo = "No upcoming meetings";

    try {
      const storedMeetings = localStorage.getItem('scheduledMeetings');
      if (storedMeetings) {
        const parsedMeetings = JSON.parse(storedMeetings);
        const upcomingMeetings = parsedMeetings
          .map((m: any) => ({ ...m, dateTime: new Date(`${format(parseISO(m.date), 'yyyy-MM-dd')}T${m.time}`) }))
          .filter((m: any) => isAfter(m.dateTime, new Date()));
        
        meetingsCount = upcomingMeetings.length;

        if (meetingsCount > 0) {
          upcomingMeetings.sort((a: any, b: any) => a.dateTime - b.dateTime);
          nextMeetingInfo = `Next: ${format(upcomingMeetings[0].dateTime, 'MMM dd, p')}`;
        }
      }
    } catch (e) {
      console.error("Failed to parse meetings from localStorage", e);
    }

    const coordinatorStats = [
      { title: "Active Projects", value: projects.filter(p => p.status === 'active' && p.progress > 0).length, icon: Briefcase, change: "" },
      { title: "Unassigned Projects", value: projects.filter(p => p.status === 'unassigned').length, icon: Briefcase, change: "Needs attention" },
      { title: "Team Leaders", value: teamLeaders.length, icon: Users, change: "All available" },
      { title: "Meetings Scheduled", value: meetingsCount, icon: CalendarPlus, change: nextMeetingInfo },
    ];

    const projectsForLeader = projects.filter(p => p.teamLeader?.id === 'leader1');
    const teamLeaderStats = [
      { title: "My Active Projects", value: projectsForLeader.filter(p => p.status === 'active').length, icon: Briefcase, change: "1 due soon" },
      { title: "Completed Projects", value: projectsForLeader.filter(p => p.status === 'completed').length, icon: CheckCircle, change: "This year" },
      { title: "My Staff", value: allStaff.length, icon: Users, change: "All assigned" },
      { title: "Meetings Scheduled", value: meetingsCount, icon: CalendarPlus, change: nextMeetingInfo },
    ];
    
    const myStaffId = typeof window !== 'undefined' ? localStorage.getItem('userId') : null;
    const myProjects = projects.filter(p => p.team?.some(member => member.id === myStaffId));
    
    const myActiveProjectsForStats = myProjects.filter(p => p.status === 'active' && p.team?.some(m => m.id === myStaffId));
    
    let totalProgress = 0;
    let progressCount = 0;
    myActiveProjectsForStats.forEach(p => {
        const myAssignment = p.team?.find(m => m.id === myStaffId);
        if(myAssignment && typeof myAssignment.progress === 'number') {
            totalProgress += myAssignment.progress;
            progressCount++;
        }
    });

    const overallProgress = progressCount > 0 ? Math.round(totalProgress / progressCount) : 0;

    const staffStats = [
        { title: "My Active Projects", value: myProjects.filter(p => p.status === 'active' && p.progress > 0).length, icon: Briefcase, change: "" },
        { title: "My Completed Projects", value: myProjects.filter(p => p.status === 'completed').length, icon: CheckCircle, change: "This year" },
        { title: "My Overall Progress", value: `${overallProgress}%`, icon: PieChart, change: "Avg. across active projects" },
    ];


    if (role === 'team_leader') {
        setStats(teamLeaderStats);
    } else if (role === 'staff') {
        setStats(staffStats);
    } else {
        setStats(coordinatorStats);
    }

  }, [role, projects]);
  
  const handleProjectUpdate = (updatedProject: Project) => {
    setProjects(prev => prev.map(p => p.id === updatedProject.id ? updatedProject : p));
  };
  
  const handleProjectAssign = (assignedProject: Project) => {
    setProjects(prev => prev.map(p => p.id === assignedProject.id ? assignedProject : p));
  };

  const handleProjectReactivate = (reactivatedProject: Project) => {
    setProjects(prev => {
        const updatedProjects = prev.map(p => {
            if (p.id === reactivatedProject.id) {
                const updatedP = {
                    ...p,
                    status: 'active',
                    dueDate: reactivatedProject.dueDate,
                    progress: reactivatedProject.progress,
                    reactivatedDate: format(new Date(), "MMM dd, yyyy"),
                };
                localStorage.setItem(`project-${reactivatedProject.id}`, JSON.stringify(updatedP));
                return updatedP;
            }
            return p;
        });
        return updatedProjects;
    });
  };
  
  if (!role) {
    return null; // Or a loading spinner
  }

  const isTeamLeader = role === 'team_leader';
  const isStaff = role === 'staff';
  const welcomeMessage = isTeamLeader ? "Welcome back, Team Leader!" : isStaff ? "Welcome back!" : "Welcome back, Project Coordinator!";

  // Coordinator views
  const activeProjects = projects.filter(p => p.status === 'active' && p.progress > 0);
  const unassignedProjects = projects.filter(p => p.status === 'unassigned');
  const completedProjects = projects.filter(p => p.status === 'completed');

  // Team Leader views
  const projectsForLeader = projects.filter(p => p.teamLeader?.id === 'leader1');
  const activeForLeader = projectsForLeader.filter(p => p.status === 'active' && p.progress > 0);
  const inactiveForLeader = projectsForLeader.filter(p => p.status === 'active' && p.progress === 0);
  const completedForLeader = projectsForLeader.filter(p => p.status === 'completed');
  
  // Staff view
  const myStaffId = typeof window !== 'undefined' ? localStorage.getItem('userId') : null;
  const myProjects = projects.filter(p => p.team?.some(member => member.id === myStaffId));
  
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
          <p className="text-muted-foreground">{welcomeMessage}</p>
        </div>
        <div className="flex gap-2">
          {!isTeamLeader && !isStaff && (
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              New Project
            </Button>
          )}
          {!isStaff && (
             <Button variant="outline" asChild>
                <Link href="/dashboard/schedule">Schedule Meeting</Link>
            </Button>
          )}
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              {stat.icon && <stat.icon className="h-4 w-4 text-muted-foreground" />}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="grid gap-8 lg:grid-cols-1">
        {isTeamLeader ? (
            <div className="grid gap-8 lg:grid-cols-2">
              <ProjectList 
                title="My Active Projects" 
                status="active" 
                projects={activeForLeader} 
                onProjectUpdate={handleProjectUpdate}
                onProjectAssign={handleProjectAssign}
                showTeamLeader={false}
              />
              <ProjectList 
                title="Inactive Projects" 
                status="inactive"
                projects={inactiveForLeader}
                onProjectUpdate={handleProjectUpdate}
                onProjectAssign={handleProjectAssign}
                onProjectReactivate={handleProjectReactivate}
                showTeamLeader={false}
              />
              <ProjectList 
                title="Completed Projects" 
                status="completed"
                projects={completedForLeader}
                onProjectUpdate={handleProjectUpdate}
                onProjectAssign={() => {}}
                onProjectReactivate={handleProjectReactivate}
                showTeamLeader={false}
              />
            </div>
        ) : isStaff ? (
            <div className="grid gap-8 lg:grid-cols-1">
               <ProjectList 
                title="My Projects" 
                status="active" // Status prop is required but we'll show all
                projects={myProjects}
                onProjectUpdate={handleProjectUpdate}
                onProjectAssign={() => {}}
                showTeamLeader={false}
              />
            </div>
        ): (
          <div className="grid gap-8 lg:grid-cols-2">
            <ProjectList 
              title="Active Projects" 
              status="active" 
              projects={activeProjects} 
              onProjectUpdate={handleProjectUpdate}
              onProjectAssign={handleProjectAssign}
            />
            <ProjectList 
              title="Unassigned Projects" 
              status="unassigned"
              projects={unassignedProjects}
              onProjectUpdate={handleProjectUpdate}
              onProjectAssign={handleProjectAssign}
            />
             <ProjectList 
              title="Completed Projects" 
              status="completed"
              projects={completedProjects}
              onProjectUpdate={handleProjectUpdate}
              onProjectAssign={() => {}}
              onProjectReactivate={handleProjectReactivate}
            />
          </div>
        )}
      </div>
    </div>
  );
}

    

    
