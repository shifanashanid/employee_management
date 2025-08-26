
'use client'

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, MoreHorizontal, Send, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
import Link from 'next/link';
import type { StaffMember } from '@/components/staff-member';
import { allStaff } from '@/components/staff-members';
import { AssignStaffToProjectDialog } from '@/components/assign-staff-to-project-dialog';
import type { Project } from '@/components/project-list';
import { Badge } from '@/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';


const allProjects: Project[] = [
  { id: 'proj1', name: 'E-commerce Platform', description: 'Build a new online store.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: 'https://placehold.co/40x40.png', initials: 'AJ' }, dueDate: 'Dec 15, 2024', progress: 75, tasks: [{id: 1, title: 'task 1'}], status: 'active', team: [{ id: 'staff1', name: 'Grace Hopper'}, { id: 'staff2', name: 'Alan Turing'}, {id: 'staff8', name: 'Barbara Liskov'}] },
  { id: 'proj2', name: 'Mobile App Redesign', description: 'Update UI/UX for the main app.', teamLeader: { id: 'leader2', name: 'Bob Williams', avatar: 'https://placehold.co/40x40.png', initials: 'BW' }, dueDate: 'Nov 30, 2024', progress: 40, tasks: [{id: 1, title: 'task 1'}], status: 'active' },
  { id: 'proj3', name: 'Data Analytics Dashboard', description: 'Create a new BI dashboard.', teamLeader: { id: 'leader3', name: 'Charlie Brown', avatar: 'https://placehold.co/40x40.png', initials: 'CB' }, dueDate: 'Jan 20, 2025', progress: 20, tasks: [{id: 1, title: 'task 1'}], status: 'active', team: [{id: 'staff5', name: 'Margaret Hamilton'}] },
  { id: 'proj15', name: 'Social Media Integration', description: 'Add social media login and sharing.', teamLeader: { id: 'leader2', name: 'Bob Williams', avatar: '', initials: 'BW' }, dueDate: 'Feb 10, 2025', progress: 30, tasks: [{id: 1, title: 'task 1'}], status: 'active' },
  { id: 'proj16', name: 'Performance Optimization', description: 'Improve application load times.', teamLeader: { id: 'leader4', name: 'David Green', avatar: '', initials: 'DG' }, dueDate: 'Feb 28, 2025', progress: 10, tasks: [{id: 1, title: 'task 1'}], status: 'active' },
  { id: 'proj17', name: 'User Profile Redesign', description: 'Update the user profile section.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, dueDate: 'Mar 15, 2025', progress: 5, tasks: [{id: 1, title: 'task 1'}], status: 'active' },
  { id: 'proj9', name: 'New Feature Development', description: 'For Project Central.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, dueDate: 'Dec 25, 2024', progress: 0, tasks: [], status: 'active', team: [{id: 'staff3', name: 'Ada Lovelace'}, {id: 'staff9', name: 'John Carmack'}] },
  { id: 'proj18', name: 'Internal Tooling', description: 'Build an internal tool for the marketing team.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, dueDate: 'Apr 05, 2025', progress: 0, tasks: [], status: 'active' },
  { id: 'proj19', name: 'A/B Testing Framework', description: 'Implement a framework for A/B testing new features.', teamLeader: { id: 'leader2', name: 'Bob Williams', avatar: '', initials: 'BW' }, dueDate: 'May 01, 2025', progress: 0, tasks: [], status: 'active' },
  { id: 'proj4', name: 'API Integration', description: 'Integrate with third-party services.', progress: 0, status: 'unassigned', team: [{id: 'staff6', name: 'Tim Berners-Lee'}] },
];

export default function StaffPage() {
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [staffToRemove, setStaffToRemove] = useState<StaffMember | null>(null);
  const [staffToAssign, setStaffToAssign] = useState<StaffMember | null>(null);
  const [isAssignProjectDialogOpen, setAssignProjectDialogOpen] = useState(false);
  const [leaderProjects, setLeaderProjects] = useState<Project[]>([]);

  useEffect(() => {
    // Assuming the logged-in team leader has id 'leader1'
    const leaderId = 'leader1';
    setLeaderProjects(allProjects.filter(p => p.teamLeader?.id === leaderId && p.status === 'active'));

    // Calculate committed projects for each staff member
    const staffWithProjectData = allStaff.map(member => {
        const committedProjectsList = allProjects.filter(p => 
            p.team?.some(teamMember => teamMember.id === member.id)
        );
        return { ...member, committedProjects: committedProjectsList.length, committedProjectsList };
    });
    setStaff(staffWithProjectData);
  }, []);

  const handleRemoveClick = (member: StaffMember) => {
    setStaffToRemove(member);
  };

  const handleAssignProjectClick = (member: StaffMember) => {
    setStaffToAssign(member);
    setAssignProjectDialogOpen(true);
  };

  const handleConfirmRemove = () => {
    if (staffToRemove) {
      setStaff(staff.filter((member) => member.id !== staffToRemove.id));
      setStaffToRemove(null);
    }
  };

  const handleAssignProject = (staffMember: StaffMember, projectId: string) => {
      const project = leaderProjects.find(p => p.id === projectId);
      if (project) {
          // This is a simulation. In a real app, you'd update your backend.
          // For now, we just update the UI state to reflect the assignment.
          setStaff(prevStaff => prevStaff.map(member => {
              if (member.id === staffMember.id) {
                  const alreadyAssigned = member.committedProjectsList?.some(p => p.id === projectId);
                  if (alreadyAssigned) return member;

                  const updatedProjectsList = [...(member.committedProjectsList || []), project];
                  return { 
                      ...member, 
                      committedProjects: updatedProjectsList.length,
                      committedProjectsList: updatedProjectsList
                  };
              }
              return member;
          }));

          // Also update the project in the mock data
          const projectToUpdate = allProjects.find(p => p.id === projectId);
          if (projectToUpdate) {
              if (!projectToUpdate.team) {
                  projectToUpdate.team = [];
              }
              if (!projectToUpdate.team.some(tm => tm.id === staffMember.id)) {
                  projectToUpdate.team.push({ id: staffMember.id, name: staffMember.name });
              }
          }
      }
  };


  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline">My Staff</h1>
            <p className="text-muted-foreground">Manage your team members and their project assignments.</p>
          </div>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Staff Member
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>My Team Members</CardTitle>
            <CardDescription>A list of all staff members in your direct team.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]"></TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="text-center">Committed Projects</TableHead>
                  <TableHead>Chat</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {staff.map((member) => (
                  <Collapsible asChild key={member.id}>
                      <>
                      <TableRow className="data-[state=open]:bg-muted/50">
                        <TableCell>
                          <CollapsibleTrigger asChild>
                            <Button variant="ghost" size="icon" disabled={member.committedProjects === 0}>
                               <ChevronDown className="h-4 w-4 transition-transform duration-200 [&[data-state=open]]:rotate-180" />
                               <span className="sr-only">Toggle projects for {member.name}</span>
                            </Button>
                          </CollapsibleTrigger>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">{member.name}</div>
                          <div className="text-sm text-muted-foreground">{member.email}</div>
                        </TableCell>
                        <TableCell>{member.role}</TableCell>
                        <TableCell className="text-center">
                            <Badge variant="secondary">{member.committedProjects ?? 0}</Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="icon" asChild>
                            <Link href={`/dashboard/chat/${member.id}`}>
                               <Send className="h-4 w-4"/>
                               <span className="sr-only">Chat with {member.name}</span>
                            </Link>
                          </Button>
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button aria-haspopup="true" size="icon" variant="ghost">
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Toggle menu for {member.name}</span>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleAssignProjectClick(member)}>
                                Assign Project
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                className="text-destructive"
                                onClick={() => handleRemoveClick(member)}
                              >
                                Remove
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                      <CollapsibleContent asChild>
                        <tr className="bg-muted/50 hover:bg-muted/50">
                            <TableCell colSpan={6} className="p-0">
                               <div className="p-4">
                                <h4 className="font-semibold mb-2 pl-2">Committed Projects</h4>
                                {member.committedProjectsList && member.committedProjectsList.length > 0 ? (
                                    <ul className="list-disc list-inside space-y-1 pl-2">
                                    {member.committedProjectsList.map(p => (
                                        <li key={p.id}>
                                            <Link href={`/dashboard/projects/${p.id}`} className="hover:underline font-medium">{p.name}</Link>
                                        </li>
                                    ))}
                                    </ul>
                                ) : (
                                    <p className="text-sm text-muted-foreground px-4 py-2">No projects assigned.</p>
                                )}
                               </div>
                            </TableCell>
                        </tr>
                      </CollapsibleContent>
                    </>
                  </Collapsible>
                ))}
              </TableBody>
            </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Remove Confirmation Dialog */}
      <AlertDialog open={!!staffToRemove} onOpenChange={(open) => !open && setStaffToRemove(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently remove {staffToRemove?.name} from your staff list.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setStaffToRemove(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmRemove} className={buttonVariants({ variant: "destructive" })}>
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Assign Project Dialog */}
      {staffToAssign && (
        <AssignStaffToProjectDialog
          open={isAssignProjectDialogOpen}
          onOpenChange={setAssignProjectDialogOpen}
          staffMember={staffToAssign}
          projects={leaderProjects}
          onAssignProject={handleAssignProject}
        />
      )}
    </>
  );
}
