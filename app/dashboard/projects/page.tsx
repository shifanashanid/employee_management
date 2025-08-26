

'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ProjectList, type Project } from '@/components/project-list';
import { format, parse } from 'date-fns';
import { teamLeaders } from '@/components/team-members';
import { ProjectTimelineChart } from '@/components/project-timeline-chart';

const allProjectsData: Project[] = [
  { id: 'proj1', name: 'E-commerce Platform', description: 'Build a new online store.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: 'https://placehold.co/40x40.png', initials: 'AJ' }, dueDate: 'Dec 15, 2024', progress: 75, tasks: [{id: 1, title: 'task 1'}], status: 'active', team: [{id: 'staff1', name: 'Grace Hopper'}, { id: 'staff2', name: 'Alan Turing'}, {id: 'staff8', name: 'Barbara Liskov'}] },
  { id: 'proj2', name: 'Mobile App Redesign', description: 'Update UI/UX for the main app.', teamLeader: { id: 'leader2', name: 'Bob Williams', avatar: 'https://placehold.co/40x40.png', initials: 'BW' }, dueDate: 'Nov 30, 2024', progress: 40, tasks: [{id: 1, title: 'task 1'}], status: 'active' },
  { id: 'proj3', name: 'Data Analytics Dashboard', description: 'Create a new BI dashboard.', teamLeader: { id: 'leader3', name: 'Charlie Brown', avatar: 'https://placehold.co/40x40.png', initials: 'CB' }, dueDate: 'Jan 20, 2025', progress: 20, tasks: [{id: 1, title: 'task 1'}], status: 'active' },
  { id: 'proj15', name: 'Social Media Integration', description: 'Add social media login and sharing.', teamLeader: { id: 'leader2', name: 'Bob Williams', avatar: '', initials: 'BW' }, dueDate: 'Feb 10, 2025', progress: 30, tasks: [{id: 1, title: 'task 1'}], status: 'active' },
  { id: 'proj16', name: 'Performance Optimization', description: 'Improve application load times.', teamLeader: { id: 'leader4', name: 'David Green', avatar: '', initials: 'DG' }, dueDate: 'Feb 28, 2025', progress: 10, tasks: [{id: 1, title: 'task 1'}], status: 'active' },
  { id: 'proj17', name: 'User Profile Redesign', description: 'Update the user profile section.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, dueDate: 'Mar 15, 2025', progress: 5, tasks: [{id: 1, title: 'task 1'}], status: 'active', team: [{id: 'staff1', name: 'Grace Hopper'}] },
  { id: 'proj9', name: 'New Feature Development', description: 'For Project Central.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, dueDate: 'Dec 25, 2024', progress: 0, tasks: [], status: 'active', team: [{id: 'staff1', name: 'Grace Hopper'}] },
  { id: 'proj18', name: 'Internal Tooling', description: 'Build an internal tool for the marketing team.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, dueDate: 'Apr 05, 2025', progress: 0, tasks: [], status: 'active', team: [{id: 'staff1', name: 'Grace Hopper'}] },
  { id: 'proj19', name: 'A/B Testing Framework', description: 'Implement a framework for A/B testing new features.', teamLeader: { id: 'leader2', name: 'Bob Williams', avatar: '', initials: 'BW' }, dueDate: 'May 01, 2025', progress: 0, tasks: [], status: 'active' },
  { id: 'proj4', name: 'API Integration', description: 'Integrate with third-party services.', progress: 0, status: 'unassigned' },
  { id: 'proj5', name: 'Marketing Website', description: 'Launch a new marketing site.', progress: 0, status: 'unassigned' },
  { id: 'proj6', name: 'Internal Wiki Setup', description: 'Setup Confluence for documentation.', progress: 0, status: 'unassigned' },
  { id: 'proj12', name: 'Cloud Infrastructure Setup', description: 'Configure AWS resources for the new platform.', progress: 0, status: 'unassigned' },
  { id: 'proj13', name: 'Customer Feedback Portal', description: 'Build a portal for users to submit feedback.', progress: 0, status: 'unassigned' },
  { id: 'proj14', name: 'Mobile App Push Notifications', description: 'Implement push notifications for the mobile app.', progress: 0, status: 'unassigned' },
  { id: 'proj7', name: 'Legacy System Migration', description: 'Migrate old database.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, dueDate: 'Oct 1, 2024', progress: 100, status: 'completed', team: [{id: 'staff1', name: 'Grace Hopper'}] },
  { id: 'proj8', name: 'Onboarding Documentation', description: 'Create new hire docs.', teamLeader: { id: 'leader5', name: 'Eve Black', avatar: 'https://placehold.co/40x40.png', initials: 'EB' }, dueDate: 'Sep 15, 2024', progress: 100, status: 'completed' },
  { id: 'proj20', name: 'Website SEO Audit', description: 'Perform a comprehensive SEO audit of the main website.', teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: '', initials: 'AJ' }, dueDate: 'Aug 20, 2024', progress: 100, status: 'completed' },
  { id: 'proj21', name: 'Q2 Financial Report', description: 'Generate and review the financial report for the second quarter.', teamLeader: { id: 'leader3', name: 'Charlie Brown', avatar: '', initials: 'CB' }, dueDate: 'Jul 05, 2024', progress: 100, status: 'completed' },
];


const projectsData: Record<string, any> = {
  'proj1': {
    id: 'proj1',
    name: 'E-commerce Platform',
    description: 'Build a new online store.',
    teamLeader: { id: 'leader1', name: 'Alice Johnson', avatar: 'https://placehold.co/40x40.png', initials: 'AJ' },
    dueDate: 'Dec 15, 2024',
    progress: 75,
    tasks: [{id: 1, title: 'task 1'}],
    team: [
      { name: 'Bob Williams', role: 'Frontend Dev', avatar: 'https://placehold.co/40x40.png', initials: 'BW', email: 'bob.w@example.com' },
      { name: 'Charlie Brown', role: 'Backend Dev', avatar: 'https://placehold.co/40x40.png', initials: 'CB', email: 'charlie.b@example.com' },
      { name: 'Diana Prince', role: 'UI/UX Designer', avatar: 'https://placehold.co/40x40.png', initials: 'DP', email: 'diana.p@example.com' },
    ]
  },
  'proj2': {
    id: 'proj2',
    name: 'Mobile App Redesign',
    description: 'Update UI/UX for the main app.',
    teamLeader: { id: 'leader2', name: 'Bob Williams', avatar: 'https://placehold.co/40x40.png', initials: 'BW' },
    dueDate: 'Nov 30, 2024',
    progress: 40,
    tasks: [{id: 1, title: 'task 1'}],
    team: [
      { name: 'Bob Williams', role: 'Team Leader', avatar: 'https://placehold.co/40x40.png', initials: 'BW', email: 'bob.w@example.com' },
    ]
  },
  'proj3': {
    id: 'proj3',
    name: 'Data Analytics Dashboard',
    description: 'Create a new BI dashboard.',
    teamLeader: { id: 'leader3', name: 'Charlie Brown', avatar: 'https://placehold.co/40x40.png', initials: 'CB' },
    dueDate: 'Jan 20, 2025',
    progress: 20,
    tasks: [{id: 1, title: 'task 1'}],
    team: [
      { name: 'Charlie Brown', role: 'Team Leader', avatar: 'https://placehold.co/40x40.png', initials: 'CB', email: 'charlie.b@example.com' },
    ]
  },
  'proj7': {
    id: 'proj7',
    name: 'Legacy System Migration',
    description: 'Migrate old database.',
    teamLeader: { id: 'leader4', name: 'David Green', avatar: 'https://placehold.co/40x40.png', initials: 'DG' },
    dueDate: 'Oct 1, 2024',
    progress: 100,
    team: [
      { name: 'David Green', role: 'Team Leader', avatar: 'https://placehold.co/40x40.png', initials: 'DG', email: 'david.g@example.com' },
      { name: 'Frank Wright', role: 'Database Admin', avatar: 'https://placehold.co/40x40.png', initials: 'FW', email: 'frank.w@example.com' },
    ]
  },
  'proj8': {
    id: 'proj8',
    name: 'Onboarding Documentation',
    description: 'Create new hire docs.',
    teamLeader: { id: 'leader5', name: 'Eve Black', avatar: 'https://placehold.co/40x40.png', initials: 'EB' },
    dueDate: 'Sep 15, 2024',
    progress: 100,
    team: [
      { name: 'Eve Black', role: 'Team Leader', avatar: 'https://placehold.co/40x40.png', initials: 'EB', email: 'eve.b@example.com' },
    ]
  },
};

function ProjectsPageContent() {
  const searchParams = useSearchParams();
  const leaderIdParam = searchParams.get('leader');
  const [role, setRole] = useState<string | null>(null);

  const [allProjects, setAllProjects] = useState<Project[]>(() => {
    if (typeof window === 'undefined') return allProjectsData;
    const storedProjects = Object.keys(localStorage).filter(key => key.startsWith('project-'));
    const projectsFromStorage = storedProjects.map(key => JSON.parse(localStorage.getItem(key)!));
    const projectIdsFromStorage = new Set(projectsFromStorage.map(p => p.id));
    const combined = [...projectsFromStorage, ...allProjectsData.filter(p => !projectIdsFromStorage.has(p.id))];
    return combined;
  });
  
  const [activeProjects, setActiveProjects] = useState<Project[]>([]);
  const [unassignedProjects, setUnassignedProjects] = useState<Project[]>([]);
  const [completedProjects, setCompletedProjects] = useState<Project[]>([]);
  const [inactiveProjects, setInactiveProjects] = useState<Project[]>([]);
  const [leaderName, setLeaderName] = useState<string | null>(null);
  
  useEffect(() => {
    const storedRole = localStorage.getItem('userRole');
    if (storedRole) {
      setRole(storedRole);
    }
  }, []);

  useEffect(() => {
    let filteredProjects = allProjects;
    const staffId = role === 'staff' ? localStorage.getItem('userId') : null;
    
    if (staffId) {
        filteredProjects = allProjects.filter(p => p.team?.some(member => member.id === staffId));
    }

    const leaderIdForFilter = leaderIdParam || (role === 'team_leader' ? 'leader1' : null);

    if (leaderIdForFilter && role !== 'staff') {
      const leader = teamLeaders.find(l => l.id === leaderIdForFilter);
      setLeaderName(leader?.name || `Leader ID: ${leaderIdForFilter}`);
      
      const allLeaderProjects = allProjects.filter(p => p.teamLeader?.id === leaderIdForFilter);
      
      const activeForLeader = allLeaderProjects.filter(p => p.status === 'active');
      const completedForLeader = allLeaderProjects.filter(p => p.status === 'completed');

      setActiveProjects(activeForLeader.filter(p => p.progress > 0));
      setInactiveProjects(activeForLeader.filter(p => p.progress === 0));
      setCompletedProjects(completedForLeader);
      setUnassignedProjects([]);
    } else {
      setActiveProjects(filteredProjects.filter(p => p.status === 'active' && p.progress > 0));
      setUnassignedProjects(filteredProjects.filter(p => p.status === 'unassigned'));
      setCompletedProjects(filteredProjects.filter(p => p.status === 'completed'));
      setInactiveProjects([]);
      setLeaderName(null);
    }
  }, [leaderIdParam, role, allProjects]);

  const handleProjectUpdate = (updatedProject: Project) => {
    const newAllProjects = allProjects.map(p => p.id === updatedProject.id ? updatedProject : p);
    setAllProjects(newAllProjects);
  };
  
  const handleProjectAssign = (assignedProject: Project) => {
    const newAllProjects = allProjects.map(p => p.id === assignedProject.id ? assignedProject : p)
    setAllProjects(newAllProjects);
  };

  const handleProjectReactivate = (reactivatedProject: Project) => {
    setCompletedProjects(prev => prev.filter(p => p.id !== reactivatedProject.id));
    const fullProjectData = projectsData[reactivatedProject.id] || reactivatedProject;
    
    const projectWithReactivationDate = {
      ...fullProjectData,
      reactivatedDate: format(new Date(), "MMM dd, yyyy"),
      status: 'active', 
    };
    
    localStorage.setItem(`project-${reactivatedProject.id}`, JSON.stringify(projectWithReactivationDate));
    
    setAllProjects(prev => [...prev.filter(p => p.id !== reactivatedProject.id), projectWithReactivationDate]);
  };
  
  const handleDueDateExtend = (project: Project, newDueDate: string) => {
    const updatedProject = { ...project, dueDate: newDueDate };
    localStorage.setItem(`project-${project.id}`, JSON.stringify(updatedProject));
    setAllProjects(prev => prev.map(p => p.id === project.id ? updatedProject : p));
  }

  if (!role) {
    return null; // Or a loading indicator
  }

  const isTeamLeader = role === 'team_leader';
  const isStaff = role === 'staff';
  const isFilteredByParam = !!leaderIdParam;

  const getPageTitle = () => {
    if (isFilteredByParam && leaderName) return `Projects for ${leaderName}`;
    if (isTeamLeader && !isFilteredByParam) return 'My Projects';
    if (isStaff) return 'My Assigned Projects';
    return 'All Projects';
  };

  const getPageDescription = () => {
    if (isFilteredByParam) return 'A filtered list of projects assigned to the selected team leader.';
    if (isTeamLeader && !isFilteredByParam) return 'All projects assigned to you.';
    if (isStaff) return 'A list of all projects you are currently assigned to.';
    return 'Manage all active, unassigned, and completed projects here.';
  }

  const allFilteredProjects = [...activeProjects, ...inactiveProjects];

  const renderLists = () => {
    if (isTeamLeader || isFilteredByParam || isStaff) {
      return (
        <div className="space-y-8">
            {activeProjects.length > 0 && (
                <ProjectList 
                    title="Active Projects" 
                    status="active" 
                    projects={activeProjects}
                    onProjectUpdate={handleProjectUpdate}
                    onProjectAssign={handleProjectAssign}
                    showTeamLeader={!isTeamLeader && !isStaff}
                />
            )}
            {inactiveProjects.length > 0 && (
                <ProjectList 
                    title="Inactive Projects" 
                    status="inactive"
                    projects={inactiveProjects}
                    onProjectUpdate={handleProjectUpdate}
                    onProjectAssign={()=>{}}
                    onProjectReactivate={() => {}}
                    showTeamLeader={!isTeamLeader && !isStaff}
                />
            )}
            {completedProjects.length > 0 && (
                <ProjectList 
                    title="Completed Projects" 
                    status="completed" 
                    projects={completedProjects}
                    onProjectUpdate={handleProjectUpdate}
                    onProjectAssign={() => {}}
                    onProjectReactivate={handleProjectReactivate}
                    showTeamLeader={!isTeamLeader && !isStaff}
                />
            )}
            {activeProjects.length === 0 && inactiveProjects.length === 0 && completedProjects.length === 0 && (
                <div className="text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg">
                    No projects found.
                </div>
            )}
        </div>
      );
    }

    return (
       <div className="grid gap-8 lg:grid-cols-1 xl:grid-cols-2">
         {activeProjects.length > 0 && (
            <ProjectList 
              title="Active Projects" 
              status="active" 
              projects={activeProjects}
              onProjectUpdate={handleProjectUpdate}
              onProjectAssign={handleProjectAssign}
              onDueDateExtend={handleDueDateExtend}
              showTeamLeader={true}
            />
          )}
          {unassignedProjects.length > 0 && (
            <ProjectList 
              title="Unassigned Projects" 
              status="unassigned"
              projects={unassignedProjects}
              onProjectUpdate={handleProjectUpdate}
              onProjectAssign={handleProjectAssign}
            />
          )}
          {completedProjects.length > 0 && (
            <ProjectList 
              title="Completed Projects" 
              status="completed" 
              className={unassignedProjects.length === 0 ? "xl:col-span-2" : ""}
              projects={completedProjects}
              onProjectUpdate={handleProjectUpdate}
              onProjectAssign={() => {}}
              onProjectReactivate={handleProjectReactivate}
              showTeamLeader={true}
            />
          )}
       </div>
    );
  };


  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-2">
            <h1 className="text-3xl font-bold font-headline">{getPageTitle()}</h1>
            <p className="text-muted-foreground">{getPageDescription()}</p>
        </div>
      </div>
      
      {allFilteredProjects.length > 0 && (
        <ProjectTimelineChart projects={allFilteredProjects} />
      )}

      {renderLists()}

    </div>
  );
}

export default function ProjectsPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ProjectsPageContent />
        </Suspense>
    );
}
