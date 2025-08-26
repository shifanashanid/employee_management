
"use client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { MoreHorizontal, CheckCircle, UserPlus, RefreshCw, AlertCircle, Users, CalendarClock, Circle, Dot } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { cn } from "@/lib/utils";
import React, { useState, useEffect } from "react";
import { UpdateProgressDialog } from "./update-progress-dialog";
import { AssignLeaderDialog } from "./assign-leader-dialog";
import { ReactivateProjectDialog } from "./reactivate-project-dialog";
import { ManageTeamDialog } from "./manage-team-dialog";
import { allStaff } from "./staff-members";
import { ExtendDueDateDialog } from "./extend-due-date-dialog";
import { Badge } from "./ui/badge";


export type ProjectStatus = 'active' | 'unassigned' | 'completed' | 'unstarted' | 'inactive';

export interface Project {
  id: string;
  name: string;
  description: string;
  teamLeader?: { id: string; name: string; avatar: string; initials: string; };
  assignedDate?: string;
  dueDate?: string;
  progress: number;
  reactivatedDate?: string;
  tasks?: { id: number; title: string; completed?: boolean }[];
  status?: string;
  team?: any[];
}

function getStatusDescription(status: ProjectStatus, title: string) {
    if (title === 'My Projects') {
        return 'An overview of all your assigned projects.'
    }
    switch (status) {
        case 'active':
            return 'Ongoing projects and their progress.';
        case 'unassigned':
            return 'Projects waiting for a team leader.';
        case 'completed':
            return 'Successfully completed projects.';
        case 'unstarted':
            return 'Projects that are assigned but have no tasks yet.';
        case 'inactive':
            return 'Projects that are assigned but have no tasks yet.';
        default:
            return '';
    }
}

interface ProjectListProps {
  title: string;
  status: ProjectStatus;
  className?: string;
  projects: Project[];
  onProjectUpdate: (updatedProject: Project) => void;
  onProjectAssign: (assignedProject: Project) => void;
  onProjectReactivate?: (reactivatedProject: Project) => void;
  onDueDateExtend?: (project: Project, newDueDate: string) => void;
  showTeamLeader?: boolean;
}


export function ProjectList({ title, status, className, projects, onProjectUpdate, onProjectAssign, onProjectReactivate, onDueDateExtend, showTeamLeader = true }: ProjectListProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isUpdateDialogOpen, setUpdateDialogOpen] = useState(false);
  const [isAssignLeaderDialogOpen, setAssignLeaderDialogOpen] = useState(false);
  const [isReactivateProjectDialogOpen, setReactivateProjectDialogOpen] = useState(false);
  const [isManageTeamDialogOpen, setManageTeamDialogOpen] = useState(false);
  const [isExtendDueDateDialogOpen, setExtendDueDateDialogOpen] = useState(false);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const storedRole = localStorage.getItem('userRole');
    if (storedRole) {
      setRole(storedRole);
    }
  }, []);

  const handleUpdateProgress = (project: Project) => {
    setSelectedProject(project);
    setUpdateDialogOpen(true);
  };

  const handleAssignLeader = (project: Project) => {
    setSelectedProject(project);
    setAssignLeaderDialogOpen(true);
  };

  const handleReactivateProject = (project: Project) => {
    setSelectedProject(project);
    setReactivateProjectDialogOpen(true);
  };

  const handleManageTeam = (project: Project) => {
    setSelectedProject(project);
    setManageTeamDialogOpen(true);
  }

  const handleExtendDueDate = (project: Project) => {
    setSelectedProject(project);
    setExtendDueDateDialogOpen(true);
  }

  const onProgressChange = (newProgress: number) => {
    if (selectedProject) {
        const isUnstarted = (!selectedProject.tasks || selectedProject.tasks.length === 0) && selectedProject.progress === 0;
        const newStatus = isUnstarted && newProgress > 0 ? 'active' : selectedProject.status;
        onProjectUpdate({ ...selectedProject, progress: newProgress, status: newStatus });
    }
  };
  
  const onAssignLeader = (leaderName: string, dueDate: string) => {
    if (selectedProject) {
      const assignedProject: Project = {
        ...selectedProject,
        status: 'active',
        teamLeader: { id: 'new-leader', name: leaderName, avatar: 'https://placehold.co/40x40.png', initials: leaderName.split(' ').map(n=>n[0]).join('') },
        dueDate: dueDate,
        progress: 0, 
      };
      onProjectAssign(assignedProject);
    }
  };

  const onReactivateProject = (dueDate: string) => {
    if (selectedProject && onProjectReactivate) {
      onProjectReactivate({ ...selectedProject, dueDate, progress: selectedProject.progress === 100 ? 90 : selectedProject.progress });
    }
  }

  const handleTeamUpdate = (newTeam: any[]) => {
     if(selectedProject) {
        onProjectUpdate({...selectedProject, team: newTeam});
     }
  }

  const onDueDateChange = (newDueDate: string) => {
    if(selectedProject && onDueDateExtend) {
        onDueDateExtend(selectedProject, newDueDate);
    }
  }

  const isCoordinator = role === 'project_coordinator';
  const isStaff = role === 'staff';

  const getStatusIndicator = (project: Project) => {
    if (project.status === 'completed') {
      return <Badge variant="secondary" className="capitalize bg-emerald-100 text-emerald-700">Completed</Badge>;
    }
    if (project.status === 'active' && project.progress === 0) {
      return <Badge variant="secondary" className="capitalize bg-amber-100 text-amber-700">Pending</Badge>;
    }
    if (project.status === 'active' && project.progress > 0) {
      return <Badge variant="secondary" className="capitalize bg-sky-100 text-sky-700">Active</Badge>;
    }
     if (project.status === 'unassigned') {
      return <Badge variant="destructive" className="capitalize">Unassigned</Badge>;
    }
    return <Badge variant="outline" className="capitalize">{project.status}</Badge>;
  };


  return (
    <>
      <Card className={cn("h-full", className)}>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>
            {getStatusDescription(status, title)}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {projects.map((project) => (
            <div key={project.id} className="group relative flex items-start space-x-4 p-2 rounded-lg hover:bg-accent/50">
              <Link href={`/dashboard/projects/${project.id}`} className="absolute inset-0 z-0" />
              <div className="flex-1 space-y-1.5">
                <p className="font-semibold leading-none">{project.name}</p>
                <p className="text-sm text-muted-foreground">{project.description}</p>
                
                {isStaff && (
                    <div className="flex items-center gap-4 pt-1">
                        {getStatusIndicator(project)}
                        <div className="flex items-center gap-2">
                            <Progress value={project.progress} className="h-2 w-24"/>
                            <span className="text-xs font-medium text-muted-foreground">{project.progress}%</span>
                        </div>
                    </div>
                )}
                
                {!isStaff && status === 'active' && (
                  <div className="flex items-center gap-2 pt-1">
                    <Progress value={project.progress} className="h-2 w-full max-w-xs"/>
                    <span className="text-xs font-medium text-muted-foreground">{project.progress}%</span>
                  </div>
                )}
                {!isStaff && status === 'unassigned' && (
                  <Button variant="outline" size="sm" className="mt-2 z-10 relative" onClick={(e) => {e.stopPropagation(); handleAssignLeader(project)}}>
                    <UserPlus className="mr-2 h-4 w-4" />
                    Assign Leader
                  </Button>
                )}
                 {!isStaff && (status === 'unstarted' || status === 'inactive') && (
                  <div className="flex items-center gap-2 pt-1 text-amber-600">
                      <AlertCircle className="h-4 w-4" />
                      <span className="text-xs font-medium">Needs tasks to be assigned</span>
                  </div>
                )}
                {!isStaff && status === 'completed' && project.dueDate && (
                  <div className="flex items-center gap-2 pt-1 text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span className="text-xs font-medium">Completed on {project.dueDate}</span>
                  </div>
                )}
              </div>
              <div className="flex flex-col items-end space-y-2">
                {status !== 'completed' && project.dueDate && (
                  <div className="text-sm text-muted-foreground whitespace-nowrap">
                    Due: {project.dueDate}
                  </div>
                )}
                {showTeamLeader && project.teamLeader ? (
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{project.teamLeader.name}</span>
                  </div>
                ) : (
                  status !== 'unassigned' && <div className="h-8"/>
                )}
              </div>
              {status !== 'unassigned' && !isStaff && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0 self-center z-10 relative">
                      <span className="sr-only">Open menu</span>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href={`/dashboard/projects/${project.id}`}>View Details</Link>
                    </DropdownMenuItem>
                    {status === 'active' && (
                      <>
                        {!isCoordinator && <DropdownMenuItem onClick={() => handleUpdateProgress(project)}>Update Progress</DropdownMenuItem>}
                        {isCoordinator && onDueDateExtend && (
                           <DropdownMenuItem onClick={() => handleExtendDueDate(project)}>
                             <CalendarClock className="mr-2 h-4 w-4" />
                             Extend Due Date
                           </DropdownMenuItem>
                        )}
                      </>
                    )}
                    {(status === 'unstarted' || status === 'inactive') && (
                      <>
                        <DropdownMenuItem onClick={() => handleUpdateProgress(project)}>Update Progress</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleManageTeam(project)}>
                            <Users className="mr-2 h-4 w-4" />
                            Manage Team
                        </DropdownMenuItem>
                      </>
                    )}
                     {status === 'completed' && onProjectReactivate && (
                      <DropdownMenuItem onClick={() => handleReactivateProject(project)}>
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Reactivate Project
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          ))}
        </CardContent>
      </Card>
      {selectedProject && (
        <UpdateProgressDialog
          open={isUpdateDialogOpen}
          onOpenChange={setUpdateDialogOpen}
          project={selectedProject}
          onProgressChange={onProgressChange}
        />
      )}
       {selectedProject && status === 'unassigned' && (
        <AssignLeaderDialog
          open={isAssignLeaderDialogOpen}
          onOpenChange={setAssignLeaderDialogOpen}
          project={selectedProject}
          onAssignLeader={onAssignLeader}
        />
      )}
      {selectedProject && status === 'completed' && (
        <ReactivateProjectDialog
          open={isReactivateProjectDialogOpen}
          onOpenChange={setReactivateProjectDialogOpen}
          project={selectedProject}
          onReactivateProject={onReactivateProject}
        />
      )}
       {selectedProject && (status === 'unstarted' || status === 'inactive') && (
        <ManageTeamDialog
            open={isManageTeamDialogOpen}
            onOpenChange={setManageTeamDialogOpen}
            projectTeam={selectedProject.team || []}
            allStaff={allStaff}
            onTeamUpdate={handleTeamUpdate}
        />
      )}
      {selectedProject && isCoordinator && onDueDateExtend && (
        <ExtendDueDateDialog
          open={isExtendDueDateDialogOpen}
          onOpenChange={setExtendDueDateDialogOpen}
          project={selectedProject}
          onDueDateChange={onDueDateChange}
        />
      )}
    </>
  );
}

    
