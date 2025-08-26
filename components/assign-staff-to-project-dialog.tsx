
'use client'

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "./ui/label";
import { type StaffMember } from "./staff-member";
import { type Project } from "./project-list";

interface AssignStaffToProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  staffMember: StaffMember;
  projects: Project[];
  onAssignProject: (staffMember: StaffMember, projectId: string) => void;
}

export function AssignStaffToProjectDialog({ open, onOpenChange, staffMember, projects, onAssignProject }: AssignStaffToProjectDialogProps) {
  const [projectId, setProjectId] = useState<string>('');

  const handleSave = () => {
    if (projectId) {
      onAssignProject(staffMember, projectId);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Assign {staffMember.name} to a Project</DialogTitle>
          <DialogDescription>
            Select one of your active projects to assign this staff member to.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
            <div className="space-y-2">
                <Label htmlFor="project-select">Active Project</Label>
                <Select onValueChange={setProjectId} value={projectId}>
                    <SelectTrigger id="project-select">
                        <SelectValue placeholder="Select a project" />
                    </SelectTrigger>
                    <SelectContent>
                        {projects.length > 0 ? (
                            projects.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)
                        ) : (
                            <SelectItem value="no-projects" disabled>No active projects available</SelectItem>
                        )}
                    </SelectContent>
                </Select>
            </div>
        </div>
        <DialogFooter className="sm:justify-end">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit" onClick={handleSave} disabled={!projectId}>Assign Project</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
