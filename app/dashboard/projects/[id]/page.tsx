
'use client'

import { useState, useEffect, use } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MessageSquare, Calendar, Check, ClipboardCheck, UserPlus, RefreshCw, ListChecks, PlusCircle, Edit, Users, User, History } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { AssignLeaderDialog } from '@/components/assign-leader-dialog';
import { useRouter } from 'next/navigation';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { UpdateProgressDialog } from '@/components/update-progress-dialog';
import { ManageTeamDialog } from '@/components/manage-team-dialog';
import { teamLeaders } from '@/components/team-members';
import type { StaffMember } from '@/components/staff-member';
import { allStaff } from '@/components/staff-members';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { format } from 'date-fns';


interface WorkLogEntry {
    id: string;
    date: string;
    text: string;
    author: string;
}

// This is mock data. In a real app, you would fetch this based on the `params.id`.
const projects: Record<string, any> = {
  'proj1': {
    id: 'proj1',
    name: 'E-commerce Platform',
    description: 'A comprehensive project to build a new online store for a client, including features like product catalog, shopping cart, checkout, and user accounts. The tech stack includes Next.js, Stripe for payments, and a Headless CMS for product management.',
    teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: 'https://placehold.co/40x40.png', initials: 'AJ', email: 'alice.j@example.com' },
    projectCoordinator: { name: 'Manasa', avatar: '', initials: 'M'},
    assignedDate: 'Oct 20, 2024',
    dueDate: 'Dec 15, 2024',
    progress: 75,
    status: 'active',
    tasks: [
      { id: 1, title: "Setup project structure", completed: true, assignedTo: 'staff2' },
      { id: 2, title: "Design database schema", completed: true, assignedTo: 'staff8' },
      { id: 3, title: "Implement user authentication", completed: true, assignedTo: 'staff2' },
      { id: 4, title: "Build product catalog page", completed: false, assignedTo: 'staff1' },
      { id: 5, title: "Integrate Stripe for payments", completed: false, assignedTo: 'staff9' },
    ],
    team: [
      { id: 'staff2', name: 'Alan Turing', role: 'Backend Developer', avatar: 'https://placehold.co/40x40.png', initials: 'AT', email: 'alan.t@example.com' },
      { id: 'staff3', name: 'Ada Lovelace', role: 'UI/UX Designer', avatar: 'https://placehold.co/40x40.png', initials: 'AL', email: 'ada.l@example.com' },
      { id: 'staff8', name: 'Barbara Liskov', role: 'Backend Developer', avatar: 'https://placehold.co/40x40.png', initials: 'BL', email: 'barbara.l@example.com' },
      { id: 'staff9', name: 'John Carmack', role: 'Frontend Developer', avatar: 'https://placehold.co/40x40.png', initials: 'JC', email: 'john.c@example.com' },
      { id: 'staff1', name: 'Grace Hopper', role: 'Frontend Developer', avatar: 'https://placehold.co/40x40.png', initials: 'GH', email: 'grace.h@example.com' },
    ]
  },
  'proj2': {
    id: 'proj2',
    name: 'Mobile App Redesign',
    description: 'Update UI/UX for the main app.',
    teamLeader: { id: 'leader2', name: 'Bob Williams', avatar: 'https://placehold.co/40x40.png', initials: 'BW', email: 'bob.w@example.com' },
    projectCoordinator: { name: 'Manasa', avatar: '', initials: 'M'},
    assignedDate: 'Nov 1, 2024',
    dueDate: 'Nov 30, 2024',
    progress: 40,
    status: 'active',
    tasks: [
      { id: 1, title: "User research", completed: true },
      { id: 2, title: "Wireframing", completed: true },
      { id: 3, title: "Prototyping", completed: false },
    ],
    team: []
  },
  'proj3': {
    id: 'proj3',
    name: 'Data Analytics Dashboard',
    description: 'Create a new BI dashboard.',
    teamLeader: { id: 'leader3', name: 'Charlie Brown', avatar: 'https://placehold.co/40x40.png', initials: 'CB', email: 'charlie.b@example.com' },
    projectCoordinator: { name: 'Manasa', avatar: '', initials: 'M'},
    assignedDate: 'Nov 10, 2024',
    dueDate: 'Jan 20, 2025',
    progress: 20,
    status: 'active',
    tasks: [
      { id: 1, title: "Define KPIs", completed: true },
      { id: 2, title: "Connect data sources", completed: false },
    ],
    team: [
       { id: 'staff5', name: 'Margaret Hamilton', role: 'Software Engineer', avatar: 'https://placehold.co/40x40.png', initials: 'MH', email: 'margaret.h@example.com' },
    ]
  },
  'proj4': {
    id: 'proj4',
    name: 'API Integration',
    description: 'Integrate with third-party services like Stripe and Twilio to enhance application functionality.',
    progress: 0,
    status: 'unassigned',
    tasks: [],
    team: [
      { id: 'staff6', name: 'Tim Berners-Lee', role: 'Web Architect', email: 'tim.b@example.com' },
    ]
  },
  'proj5': {
    id: 'proj5',
    name: 'Marketing Website',
    description: 'Launch a new responsive marketing website with a blog and lead capture forms.',
    progress: 0,
    status: 'unassigned',
    tasks: [],
    team: []
  },
  'proj6': {
    id: 'proj6',
    name: 'Internal Wiki Setup',
    description: 'Set up and configure Confluence for internal documentation, creating spaces for different teams.',
    progress: 0,
    status: 'unassigned',
    tasks: [],
    team: []
  },
  'proj7': {
    id: 'proj7',
    name: 'Legacy System Migration',
    description: 'Migrate old database to a new cloud-based solution with minimal downtime.',
    teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: 'https://placehold.co/40x40.png', initials: 'AJ', email: 'alice.j@example.com' },
    projectCoordinator: { name: 'Manasa', avatar: '', initials: 'M'},
    assignedDate: 'Aug 1, 2024',
    dueDate: 'Oct 1, 2024',
    progress: 100,
    status: 'completed',
    tasks: [
      { id: 1, title: "Plan migration strategy", completed: true },
      { id: 2, title: "Backup old database", completed: true },
      { id: 3, title: "Perform migration", completed: true },
      { id: 4, title: "Test new database", completed: true },
    ],
    team: [
      { id: 'staff7', name: 'Donald Knuth', role: 'Database Admin', avatar: 'https://placehold.co/40x40.png', initials: 'DK', email: 'frank.w@example.com' },
    ]
  },
  'proj8': {
    id: 'proj8',
    name: 'Onboarding Documentation',
    description: 'Create a comprehensive set of documentation for new hires to streamline the onboarding process.',
    teamLeader: { id: 'leader5', name: 'Eve Black', avatar: 'https://placehold.co/40x40.png', initials: 'EB', email: 'eve.b@example.com' },
    projectCoordinator: { name: 'Manasa', avatar: '', initials: 'M'},
    assignedDate: 'Jul 15, 2024',
    dueDate: 'Sep 15, 2024',
    progress: 100,
    status: 'completed',
    tasks: [
      { id: 1, title: "Outline documentation structure", completed: true },
      { id: 2, title: "Write content for each section", completed: true },
      { id: 3, title: "Review and publish", completed: true },
    ],
    team: [
    ]
  },
  'proj9': {
    id: 'proj9',
    name: 'New Feature Development',
    description: 'For Project Central.',
    teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ', email: 'alice.j@example.com' },
    projectCoordinator: { name: 'Manasa', avatar: '', initials: 'M'},
    assignedDate: 'Dec 1, 2024',
    dueDate: 'Dec 25, 2024',
    progress: 0,
    status: 'active',
    tasks: [],
    team: [
      { id: 'staff3', name: 'Ada Lovelace', role: 'UI/UX Designer', avatar: 'https://placehold.co/40x40.png', initials: 'AL', email: 'ada.l@example.com' },
      { id: 'staff9', name: 'John Carmack', role: 'Frontend Developer', avatar: 'https://placehold.co/40x40.png', initials: 'JC', email: 'john.c@example.com' },
    ]
  },
   'proj12': {
    id: 'proj12',
    name: 'Cloud Infrastructure Setup',
    description: 'Configure AWS resources for the new platform.',
    progress: 0,
    status: 'unassigned',
    tasks: [],
    team: []
  },
  'proj13': {
    id: 'proj13',
    name: 'Customer Feedback Portal',
    description: 'Build a portal for users to submit feedback.',
    progress: 0,
    status: 'unassigned',
    tasks: [],
    team: []
  },
  'proj14': {
    id: 'proj14',
    name: 'Mobile App Push Notifications',
    description: 'Implement push notifications for the mobile app.',
    progress: 0,
    status: 'unassigned',
    tasks: [],
    team: []
  },
  'proj15': {
    id: 'proj15',
    name: 'Social Media Integration',
    description: 'Add social media login and sharing.',
    teamLeader: { id: 'leader2', name: 'Bob Williams', avatar: '', initials: 'BW', email: 'bob.w@example.com' },
    projectCoordinator: { name: 'Manasa', avatar: '', initials: 'M' },
    assignedDate: 'Jan 15, 2025',
    dueDate: 'Feb 10, 2025',
    progress: 30,
    status: 'active',
    tasks: [
      { id: 1, title: 'Implement OAuth with Google', completed: false },
      { id: 2, title: 'Implement OAuth with Facebook', completed: false },
    ],
    team: []
  },
  'proj16': {
    id: 'proj16',
    name: 'Performance Optimization',
    description: 'Improve application load times.',
    teamLeader: { id: 'leader4', name: 'David Green', avatar: '', initials: 'DG', email: 'david.g@example.com' },
    projectCoordinator: { name: 'Manasa', avatar: '', initials: 'M' },
    assignedDate: 'Feb 1, 2025',
    dueDate: 'Feb 28, 2025',
    progress: 10,
    status: 'active',
    tasks: [
      { id: 1, title: 'Analyze bundle size', completed: true },
      { id: 2, title: 'Code-split components', completed: false },
    ],
    team: []
  },
  'proj17': {
    id: 'proj17',
    name: 'User Profile Redesign',
    description: 'Update the user profile section.',
    teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ', email: 'alice.j@example.com' },
    projectCoordinator: { name: 'Manasa', avatar: '', initials: 'M' },
    assignedDate: 'Mar 1, 2025',
    dueDate: 'Mar 15, 2025',
    progress: 5,
    status: 'active',
    tasks: [
       { id: 1, title: 'Create new profile page mockups', completed: false }
    ],
    team: [
        { id: 'staff4', name: 'Linus Torvalds', role: 'DevOps Engineer', avatar: 'https://placehold.co/40x40.png', initials: 'LT', email: 'linus.t@example.com' },
    ]
  },
  'proj18': {
    id: 'proj18',
    name: 'Internal Tooling',
    description: 'Build an internal tool for the marketing team.',
    teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ', email: 'alice.j@example.com' },
    projectCoordinator: { name: 'Manasa', avatar: '', initials: 'M'},
    assignedDate: 'Apr 1, 2025',
    dueDate: 'Apr 05, 2025',
    progress: 0,
    status: 'active',
    tasks: [],
    team: []
  },
  'proj19': {
    id: 'proj19',
    name: 'A/B Testing Framework',
    description: 'Implement a framework for A/B testing new features.',
    teamLeader: { id: 'leader2', name: 'Bob Williams', avatar: '', initials: 'BW', email: 'bob.w@example.com' },
    projectCoordinator: { name: 'Manasa', avatar: '', initials: 'M'},
    assignedDate: 'Apr 20, 2025',
    dueDate: 'May 01, 2025',
    progress: 0,
    status: 'active',
    tasks: [],
    team: []
  },
  'proj20': {
    id: 'proj20',
    name: 'Website SEO Audit',
    description: 'Perform a comprehensive SEO audit of the main website.',
    teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ', email: 'alice.j@example.com' },
    projectCoordinator: { name: 'Manasa', avatar: '', initials: 'M'},
    assignedDate: 'Jul 25, 2024',
    dueDate: 'Aug 20, 2024',
    progress: 100,
    status: 'completed',
    tasks: [
       { id: 1, title: "Keyword Research", completed: true },
       { id: 2, title: "On-Page SEO Analysis", completed: true },
       { id: 3, title: "Competitor Analysis", completed: true },
    ],
    team: []
  },
  'proj21': {
    id: 'proj21',
    name: 'Q2 Financial Report',
    description: 'Generate and review the financial report for the second quarter.',
    teamLeader: { id: 'leader3', name: 'Charlie Brown', avatar: '', initials: 'CB', email: 'charlie.b@example.com' },
    projectCoordinator: { name: 'Manasa', avatar: '', initials: 'M'},
    assignedDate: 'Jun 15, 2024',
    dueDate: 'Jul 05, 2024',
    progress: 100,
    status: 'completed',
    tasks: [],
    team: []
  }
};

export default function ProjectDetailsPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { id } = params;
  const [role, setRole] = useState<string | null>(null);
  const [isAssignLeaderDialogOpen, setAssignLeaderDialogOpen] = useState(false);
  const [isUpdateProgressDialogOpen, setUpdateProgressDialogOpen] = useState(false);
  const [isManageTeamDialogOpen, setManageTeamDialogOpen] = useState(false);
  
  const projectFromStorage = typeof window !== 'undefined' ? localStorage.getItem(`project-${id}`) : null;
  const projectData = projectFromStorage ? JSON.parse(projectFromStorage) : projects[id];
  const [project, setProject] = useState(projectData);
  const [newTask, setNewTask] = useState('');
  
  const [workLog, setWorkLog] = useState<WorkLogEntry[]>([]);
  const [newLogEntry, setNewLogEntry] = useState('');

  useEffect(() => {
    const storedRole = localStorage.getItem('userRole');
    if (storedRole) {
      setRole(storedRole);
    }
    const storedWorkLog = localStorage.getItem(`worklog-${id}`);
    if (storedWorkLog) {
      setWorkLog(JSON.parse(storedWorkLog));
    }
  }, [id]);
  
  if (!project) {
    return <div>Project not found</div>;
  }

  const isTeamLeader = role === 'team_leader';
  const isStaff = role === 'staff';
  
  const handleAssignLeader = (leader: string, dueDate: string) => {
    console.log(`Assigned ${leader} to ${project.name} with due date ${dueDate}`);
    router.push('/dashboard/projects');
  };

  const handleTaskUpdate = (taskId: number, updates: any) => {
    setProject((prev: any) => ({
      ...prev,
      tasks: prev.tasks.map((task: any) =>
        task.id === taskId ? { ...task, ...updates } : task
      ),
    }));
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTask.trim() === '') return;
    const newTaskObject = {
      id: project.tasks.length + 1,
      title: newTask,
      completed: false,
    };
    setProject((prev: any) => ({
      ...prev,
      tasks: [...(prev.tasks || []), newTaskObject],
    }));
    setNewTask('');
  };

  const handleProgressChange = (newProgress: number) => {
    setProject((prev: any) => {
        const isUnstarted = (!prev.tasks || prev.tasks.length === 0) && prev.progress === 0;
        const newStatus = isUnstarted && newProgress > 0 ? 'active' : prev.status;
        const updatedProject = { ...prev, progress: newProgress, status: newStatus };
        localStorage.setItem(`project-${id}`, JSON.stringify(updatedProject));
        return updatedProject;
    });
  };

  const handleTeamUpdate = (newTeam: StaffMember[]) => {
    setProject((prev: any) => {
        const updatedProject = { ...prev, team: newTeam };
        localStorage.setItem(`project-${id}`, JSON.stringify(updatedProject));
        return updatedProject;
    });
  }

  const handleAddLogEntry = (e: React.FormEvent) => {
      e.preventDefault();
      if (newLogEntry.trim() === '') return;
      const newEntry: WorkLogEntry = {
          id: new Date().toISOString(),
          date: format(new Date(), 'MMM dd, yyyy, p'),
          text: newLogEntry,
          author: 'Me',
      };
      const updatedLog = [...workLog, newEntry];
      setWorkLog(updatedLog);
      localStorage.setItem(`worklog-${id}`, JSON.stringify(updatedLog));
      setNewLogEntry('');
  }

  const isProjectStarted = project.status === 'active' || project.status === 'completed';
  const isInactive = project.status === 'active' && project.progress === 0;

  return (
    <>
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href={isStaff ? "/dashboard/my-projects" : "/dashboard/projects"}>
            <ArrowLeft />
            <span className="sr-only">Back to projects</span>
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold font-headline">{project.name}</h1>
          <p className="text-muted-foreground">Project ID: {project.id}</p>
        </div>
        <Badge className="ml-auto capitalize">{isInactive ? 'Inactive' : project.status}</Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Project Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{project.description}</p>
            </CardContent>
          </Card>

          {isStaff && (
            <Card>
              <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <History />
                    Daily Work Log
                  </CardTitle>
                  <CardDescription>Log your daily progress and updates for this project.</CardDescription>
              </CardHeader>
              <CardContent>
                  <form onSubmit={handleAddLogEntry} className="space-y-4">
                      <Textarea 
                          placeholder="What did you work on today?"
                          value={newLogEntry}
                          onChange={(e) => setNewLogEntry(e.target.value)}
                      />
                      <Button type="submit" disabled={!newLogEntry.trim()}>Log Update</Button>
                  </form>
                  <div className="mt-6 space-y-4">
                      <h4 className="font-medium">Update History</h4>
                      {workLog.length > 0 ? (
                        <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
                           {[...workLog].reverse().map(entry => (
                               <div key={entry.id} className="p-3 border rounded-lg bg-muted/50">
                                   <p className="text-sm">{entry.text}</p>
                                   <p className="text-xs text-muted-foreground mt-2">{entry.author} - {entry.date}</p>
                               </div>
                           ))}
                        </div>
                      ) : (
                          <div className="text-center text-muted-foreground py-4 border-2 border-dashed rounded-lg">
                            <p>No work has been logged for this project yet.</p>
                          </div>
                      )}
                  </div>
              </CardContent>
            </Card>
          )}
          
          {(isProjectStarted || isInactive) && !isStaff && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ListChecks />
                  Task Checklist
                </CardTitle>
              </CardHeader>
              <CardContent>
                {project.tasks && project.tasks.length > 0 ? (
                    <ul className="space-y-3">
                      {project.tasks.map((task: any) => (
                        <li key={task.id} className="p-3 border rounded-lg space-y-3">
                          <div className="flex items-start gap-3">
                            <Checkbox
                              id={`task-${task.id}`}
                              checked={task.completed}
                              onCheckedChange={(checked) => handleTaskUpdate(task.id, { completed: checked })}
                              disabled={!isTeamLeader}
                            />
                            <label 
                              htmlFor={`task-${task.id}`}
                              className={`flex-1 ${task.completed ? 'text-muted-foreground line-through' : ''} ${isTeamLeader ? 'cursor-pointer' : ''}`}
                            >
                              {task.title}
                            </label>
                          </div>
                        </li>
                      ))}
                    </ul>
                ) : (
                    <div className="text-center text-muted-foreground py-4">
                        <p>No tasks created yet.</p>
                    </div>
                )}
                {isTeamLeader && project.status !== 'completed' && (
                  <form onSubmit={handleAddTask} className="flex items-center gap-2 mt-4 pt-4 border-t">
                    <Input 
                      value={newTask}
                      onChange={(e) => setNewTask(e.target.value)}
                      placeholder="Add a new task..."
                    />
                    <Button type="submit" size="icon">
                      <PlusCircle className="h-4 w-4" />
                      <span className="sr-only">Add Task</span>
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-4">
              <CardTitle>Team</CardTitle>
              {isTeamLeader && (
                <Button variant="outline" size="sm" onClick={() => setManageTeamDialogOpen(true)}>
                  <Users className="mr-2 h-4 w-4" />
                  Manage Team
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {project.team && project.team.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {project.team.map((member: any) => (
                    <div key={member.id} className="p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                          <Avatar className="h-9 w-9">
                            <AvatarImage src={member.avatar} alt={member.name} />
                            <AvatarFallback>{member.initials}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold">{member.name}</p>
                            <p className="text-xs text-muted-foreground">{member.role}</p>
                          </div>
                      </div>
                    </div>
                  ))}
                  </div>
              ) : (
                  <div className="text-center text-muted-foreground py-4">
                      <p>No team members assigned yet.</p>
                  </div>
              )}
            </CardContent>
          </Card>

        </div>

        <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 {project.projectCoordinator && (
                    <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                            <AvatarImage src={project.projectCoordinator.avatar} alt={project.projectCoordinator.name} />
                            <AvatarFallback>
                                <User />
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold">{project.projectCoordinator.name}</p>
                            <p className="text-xs text-muted-foreground">Project Coordinator</p>
                        </div>
                    </div>
                )}
                {project.teamLeader && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                            <AvatarImage src={project.teamLeader.avatar} alt={project.teamLeader.name} />
                            <AvatarFallback>{project.teamLeader.initials}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold">{project.teamLeader.name}</p>
                            <p className="text-xs text-muted-foreground">Team Leader</p>
                        </div>
                    </div>
                    {isStaff && (
                       <Button variant="outline" size="sm" asChild>
                          <Link href={`/dashboard/chat/${project.teamLeader.id}`}>
                            <MessageSquare className="mr-2 h-4 w-4"/>
                            Chat with Leader
                          </Link>
                       </Button>
                    )}
                  </div>
                )}
                 {project.assignedDate && (
                  <div className="flex items-center gap-3">
                    <ClipboardCheck className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Project Assigned</p>
                      <p className="text-muted-foreground text-sm">{project.assignedDate}</p>
                    </div>
                  </div>
                 )}
                 {project.reactivatedDate && project.status === 'active' && (
                  <div className="flex items-center gap-3">
                    <RefreshCw className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Reactivated On</p>
                      <p className="text-muted-foreground text-sm">{project.reactivatedDate}</p>
                    </div>
                  </div>
                 )}
                {project.dueDate && (
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{project.status === 'completed' ? 'Completion Date' : 'Due Date'}</p>
                      <p className="text-muted-foreground text-sm">{project.dueDate}</p>
                    </div>
                  </div>
                )}
                {(project.status === 'active' || isInactive) && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <p className="font-medium">Overall Progress</p>
                      {isTeamLeader && (
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setUpdateProgressDialogOpen(true)}>
                          <Edit className="h-4 w-4" />
                          <span className="sr-only">Edit Progress</span>
                        </Button>
                      )}
                    </div>
                    <Progress value={project.progress} className="h-2" />
                    <p className="text-sm text-muted-foreground text-right">{project.progress}% complete</p>
                  </div>
                )}
              </CardContent>
            </Card>

          {project.status === 'unassigned' && !isTeamLeader && (
             <Card>
                <CardHeader>
                  <CardTitle>Assign Project</CardTitle>
                  <CardDescription>This project needs a team leader to get started.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button onClick={() => setAssignLeaderDialogOpen(true)} className="w-full" disabled={isTeamLeader}>
                    <UserPlus className="mr-2 h-4 w-4" />
                    Assign Leader
                  </Button>
                </CardContent>
              </Card>
          )}

        </div>
      </div>
    </div>
    <AssignLeaderDialog
      open={isAssignLeaderDialogOpen}
      onOpenChange={setAssignLeaderDialogOpen}
      project={project}
      onAssignLeader={handleAssignLeader}
    />
    <UpdateProgressDialog
        open={isUpdateProgressDialogOpen}
        onOpenChange={setUpdateProgressDialogOpen}
        project={project}
        onProgressChange={handleProgressChange}
    />
    {isTeamLeader && (
        <ManageTeamDialog
            open={isManageTeamDialogOpen}
            onOpenChange={setManageTeamDialogOpen}
            projectTeam={project.team || []}
            allStaff={allStaff}
            onTeamUpdate={handleTeamUpdate}
        />
    )}
    </>
  );
}
