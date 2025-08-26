
'use client'

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { PlusCircle, Trash2, Calendar as CalendarIcon } from 'lucide-react';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { Calendar } from './ui/calendar';
import type { StaffMember } from './staff-member';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Progress } from './ui/progress';
import { Label } from './ui/label';

interface ManageTeamDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectTeam: StaffMember[];
  allStaff: StaffMember[];
  onTeamUpdate: (newTeam: StaffMember[]) => void;
}

export function ManageTeamDialog({ open, onOpenChange, projectTeam, allStaff, onTeamUpdate }: ManageTeamDialogProps) {
  const [team, setTeam] = useState<StaffMember[]>(projectTeam);
  const [availableStaff, setAvailableStaff] = useState<StaffMember[]>([]);
  const [popoverOpen, setPopoverOpen] = useState(false);

  useEffect(() => {
    setTeam(projectTeam);
  }, [projectTeam]);
  
  useEffect(() => {
    const teamIds = new Set(team.map(member => member.id));
    setAvailableStaff(allStaff.filter(staff => !teamIds.has(staff.id)));
  }, [team, allStaff]);

  const addMemberToTeam = (member: StaffMember) => {
    const newMember: StaffMember = {
      ...member,
      startDate: format(new Date(), 'MMM dd, yyyy'),
      dueDate: format(new Date(new Date().setDate(new Date().getDate() + 30)), 'MMM dd, yyyy'),
      progress: 0,
    };
    setTeam(prev => [...prev, newMember]);
    setPopoverOpen(false);
  };
  
  const removeMemberFromTeam = (memberId: string) => {
    setTeam(prev => prev.filter(member => member.id !== memberId));
  };
  
  const handleDateChange = (memberId: string, field: 'startDate' | 'dueDate', date?: Date) => {
    if (!date) return;
    setTeam(prev => prev.map(member => 
      member.id === memberId ? { ...member, [field]: format(date, 'MMM dd, yyyy') } : member
    ));
  };
  
  const handleProgressChange = (memberId: string, progress: number) => {
    setTeam(prev => prev.map(member =>
      member.id === memberId ? { ...member, progress } : member
    ));
  };

  const handleSaveChanges = () => {
    onTeamUpdate(team);
    onOpenChange(false);
  };
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Manage Project Team</DialogTitle>
          <DialogDescription>
            Add or remove staff members and update their assignments for this project.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4 max-h-[60vh] overflow-y-auto pr-2">
            {team.map(member => (
              <div key={member.id} className="p-4 border rounded-lg space-y-4">
                <div className="flex items-center justify-between">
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
                   <Button variant="ghost" size="icon" className="text-destructive" onClick={() => removeMemberFromTeam(member.id)}>
                      <Trash2 className="h-4 w-4" />
                      <span className="sr-only">Remove</span>
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Start Date</Label>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button variant="outline" className="w-full justify-start font-normal">
                                <CalendarIcon className="mr-2 h-4 w-4"/>
                                {member.startDate}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <Calendar mode="single" selected={new Date(member.startDate!)} onSelect={(date) => handleDateChange(member.id, 'startDate', date)} initialFocus />
                        </PopoverContent>
                    </Popover>
                  </div>
                  <div className="space-y-2">
                    <Label>Due Date</Label>
                     <Popover>
                        <PopoverTrigger asChild>
                            <Button variant="outline" className="w-full justify-start font-normal">
                                <CalendarIcon className="mr-2 h-4 w-4"/>
                                {member.dueDate}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <Calendar mode="single" selected={new Date(member.dueDate!)} onSelect={(date) => handleDateChange(member.id, 'dueDate', date)} initialFocus />
                        </PopoverContent>
                    </Popover>
                  </div>
                </div>
                <div className="space-y-2">
                    <Label>Progress</Label>
                    <div className="flex items-center gap-2">
                      <Progress value={member.progress} className="h-2" />
                      <span className="text-sm font-medium">{member.progress}%</span>
                    </div>
                </div>
              </div>
            ))}
            <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
                <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full mt-4">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Staff Member
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="p-0" side="bottom" align="start">
                    <Command>
                        <CommandInput placeholder="Search staff..." />
                        <CommandList>
                            <CommandEmpty>No staff found.</CommandEmpty>
                            <CommandGroup>
                                {availableStaff.map(staff => (
                                    <CommandItem key={staff.id} value={staff.name} onSelect={() => addMemberToTeam(staff)} className="cursor-pointer">
                                        {staff.name}
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit" onClick={handleSaveChanges}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

    