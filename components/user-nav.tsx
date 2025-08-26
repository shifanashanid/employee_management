
"use client"

import React, { useState, useEffect } from "react"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"
import { EditProfileDialog } from "./edit-profile-dialog"
import { User, KeyRound } from "lucide-react"

export interface UserProfile {
    name: string;
    email: string;
    phone: string;
    initials: string;
}

const coordinatorProfile: UserProfile = {
    name: 'Manasa (Coordinator)',
    email: 'manasa.c@example.com',
    phone: '+1 888-555-1234',
    initials: 'MC'
};

const leaderProfile: UserProfile = {
    name: 'Adhil (Leader)',
    email: 'adhil123@gmail.com',
    phone: '+1 234-567-8901',
    initials: 'A'
};

const staffProfile: UserProfile = {
    name: 'Grace Hopper (Staff)',
    email: 'grace.h@example.com',
    phone: '+1 111-222-3333',
    initials: 'GH'
}

export function UserNav() {
  const [isEditDialogOpen, setEditDialogOpen] = useState(false);
  const [user, setUser] = useState<UserProfile>(coordinatorProfile);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const storedRole = localStorage.getItem('userRole');
    setRole(storedRole);
    if (storedRole === 'project_coordinator') {
      setUser(coordinatorProfile);
    } else if (storedRole === 'team_leader') {
      setUser(leaderProfile);
    } else {
      setUser(staffProfile);
    }
  }, []);

  const handleSave = (updatedUser: UserProfile) => {
    setUser(updatedUser);
  };

  return (
    <>
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10">
            <AvatarFallback>
                {user.initials || <User />}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user.name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={() => setEditDialogOpen(true)}>
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setEditDialogOpen(true)}>
            <KeyRound className="mr-2 h-4 w-4" />
            <span>Change Password</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
            <Link href="/">Logout</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
    <EditProfileDialog
        open={isEditDialogOpen}
        onOpenChange={setEditDialogOpen}
        user={user}
        onSave={handleSave}
    />
    </>
  )
}
