
import type { Project } from './project-list';

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: string;
  committedProjects?: number;
  committedProjectsList?: (Project & { staffProgress?: number })[];
  avatar?: string;
  initials?: string;
  startDate?: string;
  dueDate?: string;
  progress?: number;
}
