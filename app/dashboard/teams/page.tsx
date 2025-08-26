
'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, MoreHorizontal, ChevronDown, Briefcase, Send } from "lucide-react";
import { teamLeaders as initialTeamLeaders, type TeamLeader } from '@/components/team-members';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { buttonVariants } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import type { Project } from '@/components/project-list';
import { AddLeaderDialog } from '@/components/add-leader-dialog';
import { AssignProjectDialog } from '@/components/assign-project-dialog';
import { Progress } from '@/components/ui/progress';

// Mock Data - In a real app, this would come from a database
const initialActiveProjects: Project[] = [
  { id: 'proj1', name: 'E-commerce Platform', description: 'Build a new online store.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, dueDate: 'Dec 15, 2024', progress: 75, team: [{id: 'staff1', name: 'Grace Hopper'}] },
  { id: 'proj2', name: 'Mobile App Redesign', description: 'Update UI/UX for the main app.', teamLeader: { id: 'leader2', name: 'Bob Williams', avatar: '', initials: 'BW' }, dueDate: 'Nov 30, 2024', progress: 40 },
  { id: 'proj3', name: 'Data Analytics Dashboard', description: 'Create a new BI dashboard.', teamLeader: { id: 'leader3', name: 'Charlie Brown', avatar: '', initials: 'CB' }, dueDate: 'Jan 20, 2025', progress: 20 },
  { id: 'proj9', name: 'New Feature Development', description: 'For Project Central.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, dueDate: 'Dec 25, 2024', progress: 0, team: [{id: 'staff1', name: 'Grace Hopper'}] },
  { id: 'proj10', name: 'Security Audit', description: 'Internal systems security check.', teamLeader: { id: 'leader3', name: 'Charlie Brown', avatar: '', initials: 'CB' }, dueDate: 'Nov 15, 2024', progress: 80 },
  { id: 'proj15', name: 'Social Media Integration', description: 'Add social media login and sharing.', teamLeader: { id: 'leader2', name: 'Bob Williams', avatar: '', initials: 'BW' }, dueDate: 'Feb 10, 2025', progress: 30 },
  { id: 'proj16', name: 'Performance Optimization', description: 'Improve application load times.', teamLeader: { id: 'leader4', name: 'David Green', avatar: '', initials: 'DG' }, dueDate: 'Feb 28, 2025', progress: 10 },
  { id: 'proj17', name: 'User Profile Redesign', description: 'Update the user profile section.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, dueDate: 'Mar 15, 2025', progress: 5, team: [{id: 'staff1', name: 'Grace Hopper'}] },
  { id: 'proj18', name: 'Internal Tooling', description: 'Build an internal tool for the marketing team.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, dueDate: 'Apr 05, 2025', progress: 0 },
  { id: 'proj19', name: 'A/B Testing Framework', description: 'Implement a framework for A/B testing new features.', teamLeader: { id: 'leader2', name: 'Bob Williams', avatar: '', initials: 'BW' }, dueDate: 'May 01, 2025', progress: 0 },
];

const initialUnassignedProjects: Project[] = [
  { id: 'proj4', name: 'API Integration', description: 'Integrate with third-party services.', progress: 0 },
  { id: 'proj5', name: 'Marketing Website', description: 'Launch a new marketing site.', progress: 0 },
  { id: 'proj6', name: 'Internal Wiki Setup', description: 'Setup Confluence for documentation.', progress: 0 },
  { id: 'proj12', name: 'Cloud Infrastructure Setup', description: 'Configure AWS resources for the new platform.', progress: 0 },
  { id: 'proj13', name: 'Customer Feedback Portal', description: 'Build a portal for users to submit feedback.', progress: 0 },
  { id: 'proj14', name: 'Mobile App Push Notifications', description: 'Implement push notifications for the mobile app.', progress: 0 },
];

const completedProjectsData: Project[] = [
  { id: 'proj7', name: 'Legacy System Migration', description: 'Migrate old database.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, dueDate: 'Oct 1, 2024', progress: 100 },
  { id: 'proj8', name: 'Onboarding Documentation', description: 'Create new hire docs.', teamLeader: { id: 'leader5', name: 'Eve Black', avatar: '', initials: 'EB' }, dueDate: 'Sep 15, 2024', progress: 100 },
  { id: 'proj11', name: 'Q3 Marketing Campaign', description: 'Social media and ad campaign.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, dueDate: 'Sep 30, 2024', progress: 100 },
  { id: 'proj20', name: 'Website SEO Audit', description: 'Perform a comprehensive SEO audit of the main website.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, dueDate: 'Aug 20, 2024', progress: 100 },
  { id: 'proj21', name: 'Q2 Financial Report', description: 'Generate and review the financial report for the second quarter.', teamLeader: { id: 'leader3', name: 'Charlie Brown', avatar: '', initials: 'CB' }, dueDate: 'Jul 05, 2024', progress: 100 },
];


export default function TeamsPage() {
  const router = useRouter();
  const [leaders, setLeaders] = useState<TeamLeader[]>(initialTeamLeaders);
  const [leaderToRemove, setLeaderToRemove] = useState<TeamLeader | null>(null);
  const [leaderToAssign, setLeaderToAssign] = useState<TeamLeader | null>(null);
  const [isAddLeaderDialogOpen, setAddLeaderDialogOpen] = useState(false);
  const [isAssignProjectDialogOpen, setAssignProjectDialogOpen] = useState(false);
  const [activeProjectsData, setActiveProjectsData] = useState<Project[]>(initialActiveProjects);
  const [unassignedProjects, setUnassignedProjects] = useState<Project[]>(initialUnassignedProjects);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const storedRole = localStorage.getItem('userRole');
    setRole(storedRole);
  }, []);

  const getProjectsForLeader = (leaderId: string) => {
    const active = activeProjectsData.filter(p => p.teamLeader?.id === leaderId);
    const completed = completedProjectsData.filter(p => p.teamLeader?.id === leaderId);
    return { active, completed, totalCount: active.length + completed.length };
  };
  
  const getLeaderProgress = (leaderId: string) => {
    const { active } = getProjectsForLeader(leaderId);
    if (active.length === 0) return 0;
    const totalProgress = active.reduce((sum, p) => sum + p.progress, 0);
    return Math.round(totalProgress / active.length);
  }

  const handleRemoveClick = (leader: TeamLeader) => {
    setLeaderToRemove(leader);
  };
  
  const handleAssignClick = (leader: TeamLeader) => {
    setLeaderToAssign(leader);
    setAssignProjectDialogOpen(true);
  };

  const handleConfirmRemove = () => {
    if (leaderToRemove) {
      setLeaders(leaders.filter((leader) => leader.id !== leaderToRemove.id));
      setLeaderToRemove(null);
    }
  };

  const handleAddLeader = (newLeader: Omit<TeamLeader, 'id' | 'avatar' | 'initials'>) => {
    const newId = `leader${leaders.length + 1}`;
    const initials = newLeader.name.split(' ').map(n => n[0]).join('');
    setLeaders(prev => [...prev, {
        ...newLeader,
        id: newId,
        avatar: `https://placehold.co/40x40.png`,
        initials: initials
    }]);
  };
  
  const handleAssignProject = (leader: TeamLeader, projectId: string, dueDate: string) => {
    const projectToAssign = unassignedProjects.find(p => p.id === projectId);
    if (!projectToAssign) return;

    const assignedProject: Project = {
      ...projectToAssign,
      teamLeader: { id: leader.id, name: leader.name, avatar: leader.avatar, initials: leader.initials },
      dueDate,
      progress: 5,
    };

    setUnassignedProjects(prev => prev.filter(p => p.id !== projectId));
    setActiveProjectsData(prev => [...prev, assignedProject]);
  };

  const getProjectsForStaffAndLeader = (leaderId: string) => {
    const staffId = localStorage.getItem('userId');
    return [...initialActiveProjects, ...completedProjectsData]
        .filter(p => p.teamLeader?.id === leaderId && p.team?.some(member => member.id === staffId))
        .map(p => p.name);
  }

  if (!role) return null; // Or a loading indicator
  const isStaff = role === 'staff';

  if (isStaff) {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">My Team Leaders</h1>
                <p className="text-muted-foreground">A list of leaders for your assigned projects.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Team Leaders</CardTitle>
                    <CardDescription>Contact your team leader for project-related questions.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Leader</TableHead>
                                <TableHead>Assigned Project(s)</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {initialTeamLeaders.map(leader => {
                                const projects = getProjectsForStaffAndLeader(leader.id);
                                return (
                                    <TableRow key={leader.id}>
                                        <TableCell className="font-medium">{leader.name}</TableCell>
                                        <TableCell>
                                            {projects.length > 0 ? (
                                                <ul className="list-disc list-inside">
                                                    {projects.map(p => <li key={p}>{p}</li>)}
                                                </ul>
                                            ) : (
                                                <p className="text-muted-foreground">No projects assigned.</p>
                                            )}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="sm" asChild>
                                                <Link href={`/dashboard/chat/${leader.id}`}>
                                                    <Send className="mr-2 h-4 w-4" />
                                                    Chat
                                                </Link>
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
  }

  return (
    <>
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline">Team Management</h1>
          <p className="text-muted-foreground">Manage your team leaders and their details.</p>
        </div>
        {!isStaff && (
          <Button onClick={() => setAddLeaderDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Team Leader
          </Button>
        )}
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Team Leaders</CardTitle>
          <CardDescription>A list of all team leaders in your organization. Click a leader to see their projects.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]"></TableHead>
                <TableHead>Leader</TableHead>
                <TableHead className="text-center">Total Projects</TableHead>
                <TableHead>Overall Progress</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaders.map((leader) => {
                const { active, completed, totalCount } = getProjectsForLeader(leader.id);
                const overallProgress = getLeaderProgress(leader.id);
                return (
                <Collapsible asChild key={leader.id}>
                  <>
                  <TableRow>
                    <TableCell>
                      <CollapsibleTrigger asChild>
                        <Button variant="ghost" size="icon" disabled={active.length === 0 && completed.length === 0}>
                           <ChevronDown className="h-4 w-4 transition-transform duration-200 [&[data-state=open]]:rotate-180" />
                           <span className="sr-only">Toggle projects</span>
                        </Button>
                      </CollapsibleTrigger>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{leader.name}</div>
                      <div className="text-sm text-muted-foreground hidden md:block">{leader.email}</div>
                      <div className="text-sm text-muted-foreground hidden lg:block">{leader.phone}</div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline">{totalCount}</Badge>
                    </TableCell>
                    <TableCell>
                        <div className="flex items-center gap-2">
                           <Progress value={overallProgress} className="h-2 w-24" />
                           <span className="text-xs text-muted-foreground">{overallProgress}%</span>
                        </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" asChild>
                            <Link href={`/dashboard/chat/${leader.id}`}>
                                <Send />
                                <span className="sr-only">Chat</span>
                            </Link>
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button aria-haspopup="true" size="icon" variant="ghost">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Toggle menu</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleAssignClick(leader)}>
                              <Briefcase className="mr-2 h-4 w-4" />
                              Assign Project
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={() => handleRemoveClick(leader)}
                            >
                              Remove
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableCell>
                  </TableRow>
                  <CollapsibleContent asChild>
                    <tr className="bg-muted/50 hover:bg-muted/50">
                        <TableCell colSpan={7} className="p-0">
                           <div className="p-4">
                            <h4 className="font-semibold mb-2">Assigned Projects</h4>
                            {active.length === 0 && completed.length === 0 ? (
                                <p className="text-sm text-muted-foreground">No projects assigned.</p>
                            ) : (
                                <div className="grid md:grid-cols-2 gap-4">
                                    {active.length > 0 && (
                                        <div>
                                            <h5 className="font-medium text-sm mb-1">Active</h5>
                                            <ul className="list-disc list-inside text-sm space-y-1">
                                                {active.map(p => <li key={p.id}><Link href={`/dashboard/projects/${p.id}`} className="hover:underline">{p.name}</Link></li>)}
                                            </ul>
                                        </div>
                                    )}
                                    {completed.length > 0 && (
                                         <div>
                                            <h5 className="font-medium text-sm mb-1">Completed</h5>
                                            <ul className="list-disc list-inside text-sm space-y-1">
                                                {completed.map(p => <li key={p.id}><Link href={`/dashboard/projects/${p.id}`} className="hover:underline">{p.name}</Link></li>)}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            )}
                           </div>
                        </TableCell>
                    </tr>
                  </CollapsibleContent>
                  </>
                </Collapsible>
              )})}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>

    {/* Remove Confirmation Dialog */}
    <AlertDialog open={!!leaderToRemove} onOpenChange={(open) => !open && setLeaderToRemove(null)}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently remove {leaderToRemove?.name} from the team leaders list.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={() => setLeaderToRemove(null)}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleConfirmRemove} className={buttonVariants({ variant: "destructive" })}>
            Remove
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    
    <AddLeaderDialog
        open={isAddLeaderDialogOpen}
        onOpenChange={setAddLeaderDialogOpen}
        onAdd={handleAddLeader}
    />
    
    {leaderToAssign && (
        <AssignProjectDialog
            open={isAssignProjectDialogOpen}
            onOpenChange={setAssignProjectDialogOpen}
            leader={leaderToAssign}
            unassignedProjects={unassignedProjects}
            onAssignProject={handleAssignProject}
        />
    )}
    </>
  );
}
