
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type TeamLeader } from './team-members';

interface AddLeaderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (leader: Omit<TeamLeader, 'id' | 'avatar' | 'initials'>) => void;
}

const initialFormState = {
    name: '',
    email: '',
    phone: '',
};

export function AddLeaderDialog({ open, onOpenChange, onAdd }: AddLeaderDialogProps) {
  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    if (open) {
      setFormData(initialFormState);
    }
  }, [open]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };
  
  const handleSave = () => {
    onAdd(formData);
    onOpenChange(false);
  };

  const isFormValid = formData.name.trim() !== '' && formData.email.trim() !== '' && formData.phone.trim() !== '';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Team Leader</DialogTitle>
          <DialogDescription>
            Enter the details for the new team leader.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" value={formData.name} onChange={handleChange} placeholder="e.g. Jane Doe" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={formData.email} onChange={handleChange} placeholder="e.g. jane.d@example.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="e.g. +1 234-567-8901"/>
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit" onClick={handleSave} disabled={!isFormValid}>Add Leader</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
