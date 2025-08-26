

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
import { teamLeaders } from "./team-members";

interface Project {
  id: string;
  name: string;
}

interface AssignLeaderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: Project;
  onAssignLeader: (leader: string, dueDate: string) => void;
}

export function AssignLeaderDialog({ open, onOpenChange, project, onAssignLeader }: AssignLeaderDialogProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [leader, setLeader] = useState<string>('');

  const handleSave = () => {
    if (date && leader) {
      onAssignLeader(leader, format(date, "MMM dd, yyyy"));
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Assign Leader for {project.name}</DialogTitle>
          <DialogDescription>
            Select a team leader and set an upcoming date for this project.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
            <div className="space-y-2">
                <Label htmlFor="leader-select">Team Leader</Label>
                <Select onValueChange={setLeader} value={leader}>
                    <SelectTrigger id="leader-select">
                        <SelectValue placeholder="Select a team leader" />
                    </SelectTrigger>
                    <SelectContent>
                        {teamLeaders.map(l => <SelectItem key={l.id} value={l.name}>{l.name}</SelectItem>)}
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
          <Button type="submit" onClick={handleSave} disabled={!date || !leader}>Assign Project</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

    