
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import React from 'react';
import { allStaff } from "./staff-members";
import { teamLeaders } from "./team-members";

const formSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
  role: z.enum(["project_coordinator", "team_leader", "staff"]),
});

const userMap: Record<string, { id: string, role: string }> = {
    'manasa.c@example.com': { id: 'coordinator1', role: 'project_coordinator' },
    'alice.j@example.com': { id: 'leader1', role: 'team_leader' },
    'bob.w@example.com': { id: 'leader2', role: 'team_leader' },
    'charlie.b@example.com': { id: 'leader3', role: 'team_leader' },
    'david.g@example.com': { id: 'leader4', role: 'team_leader' },
    'eve.b@example.com': { id: 'leader5', role: 'team_leader' },
    'grace.h@example.com': { id: 'staff1', role: 'staff' },
    'alan.t@example.com': { id: 'staff2', role: 'staff' },
    'ada.l@example.com': { id: 'staff3', role: 'staff' },
    'linus.t@example.com': { id: 'staff4', role: 'staff' },
    'margaret.h@example.com': { id: 'staff5', role: 'staff' },
    'tim.b@example.com': { id: 'staff6', role: 'staff' },
    'donald.k@example.com': { id: 'staff7', role: 'staff' },
    'barbara.l@example.com': { id: 'staff8', role: 'staff' },
    'john.c@example.com': { id: 'staff9', role: 'staff' },
    'vint.c@example.com': { id: 'staff10', role: 'staff' },
};


export function LoginForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      role: "project_coordinator",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    console.log(values);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      const user = userMap[values.email];

      // Store role and ID in local storage to persist across pages
      if (user && user.role === values.role) {
        localStorage.setItem('userRole', values.role);
        localStorage.setItem('userId', user.id);
        router.push('/dashboard');
      } else {
         // Fallback for any other valid login for demo purposes
        localStorage.setItem('userRole', values.role);
        if (values.role === 'team_leader') localStorage.setItem('userId', 'leader1');
        if (values.role === 'staff') localStorage.setItem('userId', 'staff1');
        if (values.role === 'project_coordinator') localStorage.setItem('userId', 'coordinator1');
        router.push('/dashboard');
      }
    }, 1500);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="name@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••••" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="role"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Role</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="project_coordinator">Project Coordinator</SelectItem>
                  <SelectItem value="team_leader">Team Leader</SelectItem>
                  <SelectItem value="staff">Staff</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Login
        </Button>
      </form>
    </Form>
  );
}
