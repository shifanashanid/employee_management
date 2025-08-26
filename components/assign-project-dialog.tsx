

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
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";
import { Label } from "./ui/label";
import { type TeamLeader } from "./team-members";
import { type Project } from "./project-list";

interface AssignProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  leader: TeamLeader;
  unassignedProjects: Project[];
  onAssignProject: (leader: TeamLeader, projectId: string, dueDate: string) => void;
}

export function AssignProjectDialog({ open, onOpenChange, leader, unassignedProjects, onAssignProject }: AssignProjectDialogProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [projectId, setProjectId] = useState<string>('');

  const handleSave = () => {
    if (date && projectId) {
      onAssignProject(leader, projectId, format(date, "MMM dd, yyyy"));
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Assign Project to {leader.name}</DialogTitle>
          <DialogDescription>
            Select a project and set an upcoming date to assign it to this leader.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
            <div className="space-y-2">
                <Label htmlFor="project-select">Unassigned Project</Label>
                <Select onValueChange={setProjectId} value={projectId}>
                    <SelectTrigger id="project-select">
                        <SelectValue placeholder="Select a project" />
                    </SelectTrigger>
                    <SelectContent>
                        {unassignedProjects.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
             <div className="space-y-2">
                <Label>Upcoming Date</Label>
                <div className="flex justify-center rounded-md border">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                        disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1))}
                    />
                </div>
            </div>
        </div>
        <DialogFooter className="sm:justify-end">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit" onClick={handleSave} disabled={!date || !projectId}>Assign Project</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

    