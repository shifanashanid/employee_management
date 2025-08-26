
'use client'

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Edit } from 'lucide-react';
import type { Project } from '@/components/project-list';
import type { StaffMember } from '@/components/staff-member';
import { UpdateProgressDialog } from '@/components/update-progress-dialog';


const allProjectsData: (Project & {team?: (StaffMember & {progress?: number, assignedDate?: string, dueDate?: string})[]})[] = [
  { id: 'proj1', name: 'E-commerce Platform', description: 'Build a new online store.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: 'https://placehold.co/40x40.png', initials: 'AJ' }, assignedDate: 'Oct 20, 2024', dueDate: 'Dec 15, 2024', progress: 75, status: 'active', 
    team: [
        { id: 'staff1', name: 'Grace Hopper', role: 'Frontend Developer', email: 'grace.h@example.com', progress: 80, assignedDate: 'Oct 22, 2024', dueDate: 'Dec 10, 2024'}, 
        { id: 'staff2', name: 'Alan Turing', role: 'Backend Developer', email: 'alan.t@example.com', progress: 60, assignedDate: 'Oct 22, 2024', dueDate: 'Dec 10, 2024'}, 
        { id: 'staff8', name: 'Barbara Liskov', role: 'Backend Developer', email: 'barbara.l@example.com', progress: 90, assignedDate: 'Oct 22, 2024', dueDate: 'Dec 1, 2024'}
    ] 
  },
   { id: 'proj2', name: 'Mobile App Redesign', description: 'Update UI/UX for the main app.', teamLeader: { id: 'leader2', name: 'Bob Williams', avatar: 'https://placehold.co/40x40.png', initials: 'BW' }, dueDate: 'Nov 30, 2024', progress: 40, status: 'active' },
   { id: 'proj3', name: 'Data Analytics Dashboard', description: 'Create a new BI dashboard.', teamLeader: { id: 'leader3', name: 'Charlie Brown', avatar: 'https://placehold.co/40x40.png', initials: 'CB' }, dueDate: 'Jan 20, 2025', progress: 20, status: 'active' },
   { id: 'proj15', name: 'Social Media Integration', description: 'Add social media login and sharing.', teamLeader: { id: 'leader2', name: 'Bob Williams', avatar: '', initials: 'BW' }, dueDate: 'Feb 10, 2025', progress: 30, status: 'active' },
   { id: 'proj16', name: 'Performance Optimization', description: 'Improve application load times.', teamLeader: { id: 'leader4', name: 'David Green', avatar: '', initials: 'DG' }, dueDate: 'Feb 28, 2025', progress: 10, status: 'active' },
  { id: 'proj9', name: 'New Feature Development', description: 'For Project Central.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, assignedDate: 'Dec 1, 2024', dueDate: 'Dec 25, 2024', progress: 0, status: 'active', 
    team: [
        {id: 'staff1', name: 'Grace Hopper', role: 'Frontend Developer', email: 'grace.h@example.com', progress: 10, assignedDate: 'Dec 2, 2024', dueDate: 'Dec 20, 2024'}, 
        {id: 'staff3', name: 'Ada Lovelace', role: 'UI/UX Designer', email: 'ada.l@example.com', progress: 15, assignedDate: 'Dec 2, 2024', dueDate: 'Dec 20, 2024'}
    ] 
  },
  { id: 'proj17', name: 'User Profile Redesign', description: 'Update the user profile section.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, assignedDate: 'Mar 1, 2025', dueDate: 'Mar 15, 2025', progress: 5, status: 'active',
    team: [
        {id: 'staff1', name: 'Grace Hopper', role: 'Frontend Developer', email: 'grace.h@example.com', progress: 5, assignedDate: 'Mar 2, 2025', dueDate: 'Mar 14, 2025'},
        {id: 'staff4', name: 'Linus Torvalds', role: 'DevOps Engineer', email: 'linus.t@example.com', progress: 8, assignedDate: 'Mar 2, 2025', dueDate: 'Mar 14, 2025'}
    ]
  },
];


export default function MyProjectsPage() {
    const [myProjects, setMyProjects] = useState<(Project & { staffProgress?: number })[]>([]);
    const [projectToUpdate, setProjectToUpdate] = useState<(Project & { staffProgress?: number }) | null>(null);
    const [isUpdateProgressDialogOpen, setUpdateProgressDialogOpen] = useState(false);


    useEffect(() => {
        const myStaffId = localStorage.getItem('userId');
        if (!myStaffId) return;

        const assignedProjects = allProjectsData
            .filter(p => p.team?.some(member => member.id === myStaffId))
            .map(p => {
                const myAssignment = p.team?.find(member => member.id === myStaffId);
                return {
                    ...p,
                    staffProgress: myAssignment?.progress ?? 0,
                    assignedDate: myAssignment?.assignedDate, // Use staff-specific assigned date
                    dueDate: myAssignment?.dueDate, // Use staff-specific due date
                }
            });
        setMyProjects(assignedProjects);
    }, []);

    const handleUpdateProgressClick = (project: Project & { staffProgress?: number }) => {
        setProjectToUpdate(project);
        setUpdateProgressDialogOpen(true);
    }
    
    const handleProgressChange = (newProgress: number) => {
        if (!projectToUpdate) return;
        
        setMyProjects(prevProjects => prevProjects.map(p => 
            p.id === projectToUpdate.id ? { ...p, staffProgress: newProgress } : p
        ));
    }

    return (
        <>
        <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold font-headline">My Projects</h1>
              <p className="text-muted-foreground">A list of all projects you are assigned to.</p>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Assigned Projects</CardTitle>
                    <CardDescription>Track your progress and deadlines for each project.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Project Name</TableHead>
                                <TableHead>Assigned</TableHead>
                                <TableHead>Due</TableHead>
                                <TableHead>My Progress</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {myProjects.map(project => (
                                <TableRow key={project.id}>
                                    <TableCell>
                                        <Link href={`/dashboard/projects/${project.id}`} className="font-medium hover:underline">
                                            {project.name}
                                        </Link>
                                    </TableCell>
                                    <TableCell>{project.assignedDate}</TableCell>
                                    <TableCell>{project.dueDate}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Progress value={project.staffProgress} className="h-2 w-24" />
                                            <span>{project.staffProgress}%</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" onClick={() => handleUpdateProgressClick(project)}>
                                            <Edit className="h-4 w-4" />
                                            <span className="sr-only">Update Progress</span>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
        {projectToUpdate && (
            <UpdateProgressDialog
                open={isUpdateProgressDialogOpen}
                onOpenChange={setUpdateProgressDialogOpen}
                project={{...projectToUpdate, progress: projectToUpdate.staffProgress ?? 0}}
                onProgressChange={handleProgressChange}
            />
        )}
        </>
    )
}

    