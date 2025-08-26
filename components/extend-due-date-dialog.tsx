

'use client'

import { useState, useEffect } from "react";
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
import { format, parse, isValid } from "date-fns";
import { Label } from "./ui/label";
import { Input } from "./ui/input";

interface Project {
  id: string;
  name: string;
  dueDate?: string;
}

interface ExtendDueDateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: Project;
  onDueDateChange: (newDueDate: string) => void;
}

export function ExtendDueDateDialog({ open, onOpenChange, project, onDueDateChange }: ExtendDueDateDialogProps) {
  const [date, setDate] = useState<Date | undefined>(project.dueDate ? new Date(project.dueDate) : new Date());
  const [inputValue, setInputValue] = useState<string>("");

  useEffect(() => {
    const initialDate = project.dueDate ? new Date(project.dueDate) : new Date();
    setDate(initialDate);
    setInputValue(format(initialDate, "MMM dd, yyyy"));
  }, [project, open]);

  const handleDateSelect = (selectedDate: Date | undefined) => {
    setDate(selectedDate);
    if (selectedDate) {
      setInputValue(format(selectedDate, "MMM dd, yyyy"));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    const parsedDate = parse(e.target.value, "MMM dd, yyyy", new Date());
    if (isValid(parsedDate)) {
      setDate(parsedDate);
    } else {
      setDate(undefined);
    }
  };

  const handleSave = () => {
    if (date) {
      onDueDateChange(format(date, "MMM dd, yyyy"));
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Extend Upcoming Date for {project.name}</DialogTitle>
          <DialogDescription>
            Select a new upcoming date for this project, or type it in directly.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
             <div className="space-y-2">
                <Label htmlFor="dueDateInput">New Upcoming Date</Label>
                <Input 
                    id="dueDateInput"
                    value={inputValue}
                    onChange={handleInputChange}
                    placeholder="e.g. Jan 01, 2025"
                />
                <div className="flex justify-center rounded-md border mt-2">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={handleDateSelect}
                        initialFocus
                        disabled={(d) => d < new Date(new Date().setDate(new Date().getDate() - 1))}
                    />
                </div>
            </div>
        </div>
        <DialogFooter className="sm:justify-end">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit" onClick={handleSave} disabled={!date}>Save New Date</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

    