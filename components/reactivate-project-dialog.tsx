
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
import { format } from "date-fns";
import { Label } from "./ui/label";

interface Project {
  id: string;
  name: string;
}

interface ReactivateProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: Project;
  onReactivateProject: (dueDate: string) => void;
}

export function ReactivateProjectDialog({ open, onOpenChange, project, onReactivateProject }: ReactivateProjectDialogProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const handleSave = () => {
    if (date) {
      onReactivateProject(format(date, "MMM dd, yyyy"));
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Reactivate {project.name}</DialogTitle>
          <DialogDescription>
            Set a new due date to reactivate this project. It will be moved back to the "Active Projects" list.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
             <div className="space-y-2">
                <Label>New Due Date</Label>
                <div className="flex justify-center rounded-md border">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                    />
                </div>
            </div>
        </div>
        <DialogFooter className="sm:justify-end">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit" onClick={handleSave} disabled={!date}>Reactivate Project</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
