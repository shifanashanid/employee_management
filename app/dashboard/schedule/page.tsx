
'use client'

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { format, parse } from 'date-fns';
import { CalendarPlus, Check, ChevronsUpDown, Users, Clock, Trash2, Search } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { cn } from '@/lib/utils';
import { allStaff } from '@/components/staff-members';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { teamLeaders } from '@/components/team-members';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Meeting {
    id: string;
    date: string; // Store as ISO string
    time: string; // Stored in HH:mm 24-hour format
    participants: string[];
}

export default function SchedulePage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [hour, setHour] = useState('');
  const [minute, setMinute] = useState('');
  const [ampm, setAmPm] = useState('PM');
  const [selectedParticipants, setSelectedParticipants] = useState<string[]>([]);
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const { toast } = useToast();
  const [open, setOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const storedMeetings = localStorage.getItem('scheduledMeetings');
    if (storedMeetings) {
      setMeetings(JSON.parse(storedMeetings));
    }
  }, []);

  useEffect(() => {
    if (meetings.length > 0 || localStorage.getItem('scheduledMeetings')) {
      localStorage.setItem('scheduledMeetings', JSON.stringify(meetings));
    }
  }, [meetings]);

  const handleScheduleMeeting = () => {
    // Validate inputs
    const hourNum = parseInt(hour, 10);
    const minuteNum = parseInt(minute, 10);

    if (!date || !hour || !minute || selectedParticipants.length === 0 || isNaN(hourNum) || isNaN(minuteNum) || hourNum < 1 || hourNum > 12 || minuteNum < 0 || minuteNum > 59) {
      toast({
        variant: "destructive",
        title: "Invalid Information",
        description: "Please select a date, at least one participant, and enter a valid time (HH: 1-12, MM: 0-59).",
      });
      return;
    }

    // Convert to 24-hour format for storage
    let twentyFourHour = hourNum;
    if (ampm === 'PM' && hourNum < 12) {
      twentyFourHour += 12;
    }
    if (ampm === 'AM' && hourNum === 12) { // Midnight case
      twentyFourHour = 0;
    }
    
    const timeString = `${String(twentyFourHour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
    
    const formattedDate = format(date, "MMMM dd, yyyy");
    const formattedTime = `${String(hourNum).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${ampm}`;
    const participantsString = selectedParticipants.join(', ');

    const newMeeting: Meeting = {
        id: new Date().toISOString(),
        date: date.toISOString(),
        time: timeString,
        participants: selectedParticipants,
    };

    setMeetings(prev => [...prev, newMeeting]);

    const notificationMessage = `A meeting with ${participantsString} has been scheduled for ${formattedDate} at ${formattedTime}.`;

    if (selectedParticipants.includes('Manasa')) {
        const meetingDateTime = new Date(date);
        meetingDateTime.setHours(twentyFourHour, minuteNum, 0, 0);

        localStorage.setItem('meetingNotification', JSON.stringify({
            message: notificationMessage,
            dateTime: meetingDateTime.toISOString(),
        }));
        window.dispatchEvent(new Event('storage'));
    }

    toast({
      title: "Meeting Scheduled",
      description: notificationMessage,
    });

    // Reset form
    setDate(new Date());
    setHour('');
    setMinute('');
    setAmPm('PM');
    setSelectedParticipants([]);
    setSearchTerm('');
  };
  
  const handleParticipantSelect = (participantName: string) => {
    setSelectedParticipants(prev => 
      prev.includes(participantName) 
        ? prev.filter(l => l !== participantName)
        : [...prev, participantName]
    )
  }

  const handleCancelMeeting = (meetingId: string) => {
    setMeetings(prev => prev.filter(m => m.id !== meetingId));
    toast({
        title: "Meeting Canceled",
        description: "The meeting has been removed from your upcoming schedule.",
    });
  }
  
  const isFormValid = date && hour && minute && selectedParticipants.length > 0;

  const allParticipants = [...teamLeaders, ...allStaff].filter(p => p.name !== 'Manasa (Coordinator)');

  const filteredParticipants = allParticipants.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const allFilteredNames = filteredParticipants.map(p => p.name);
      setSelectedParticipants(Array.from(new Set([...selectedParticipants, ...allFilteredNames])));
    } else {
      const allFilteredNamesSet = new Set(filteredParticipants.map(p => p.name));
      setSelectedParticipants(selectedParticipants.filter(name => !allFilteredNamesSet.has(name)));
    }
  };

  const areAllFilteredSelected = filteredParticipants.length > 0 && filteredParticipants.every(p => selectedParticipants.includes(p.name));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Schedule a Meeting</h1>
        <p className="text-muted-foreground">View your upcoming meetings or schedule a new one.</p>
      </div>
      
      <div className="grid gap-8 lg:grid-cols-1">
        <Card>
            <CardHeader>
                <CardTitle>Upcoming Meetings</CardTitle>
                <CardDescription>A list of your scheduled meetings.</CardDescription>
            </CardHeader>
            <CardContent>
                {meetings.length === 0 ? (
                     <div className="flex flex-col items-center justify-center h-full min-h-[200px] text-center text-muted-foreground border-2 border-dashed rounded-lg p-4">
                        <CalendarPlus className="h-12 w-12 mb-4" />
                        <h3 className="text-lg font-semibold">No Upcoming Meetings</h3>
                        <p className="text-sm">Use the form below to schedule a new meeting.</p>
                    </div>
                ) : (
                    <ul className="space-y-4">
                        {meetings.sort((a,b) => {
                            const dateA = new Date(`${format(new Date(a.date), 'yyyy-MM-dd')}T${a.time}`);
                            const dateB = new Date(`${format(new Date(b.date), 'yyyy-MM-dd')}T${b.time}`);
                            return dateA.getTime() - dateB.getTime();
                        }).map(meeting => {
                             const meetingDateTime = new Date(`${format(new Date(meeting.date), 'yyyy-MM-dd')}T${meeting.time}`);
                             const formattedTime = meetingDateTime.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
                            return (
                            <li key={meeting.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                                <div className="flex-1 space-y-2">
                                    <p className="font-bold text-lg">{format(new Date(meeting.date), 'MMMM dd, yyyy')}</p>
                                    <div className="flex items-center text-sm text-muted-foreground">
                                        <Clock className="mr-2 h-4 w-4" />
                                        <span>{formattedTime}</span>
                                    </div>
                                    <div className="flex items-center text-sm text-muted-foreground">
                                        <Users className="mr-2 h-4 w-4" />
                                        <span>{meeting.participants.join(', ')}</span>
                                    </div>
                                </div>
                                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive/80 mt-2 sm:mt-0" onClick={() => handleCancelMeeting(meeting.id)}>
                                    <Trash2 className="h-5 w-5" />
                                    <span className="sr-only">Cancel Meeting</span>
                                </Button>
                            </li>
                        )})}
                    </ul>
                )}
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
            <CardTitle>New Meeting</CardTitle>
            <CardDescription>Fill in the details below to schedule your meeting.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">

                <div className="space-y-2 md:col-span-1 flex flex-col items-center">
                    <Label>Select Date</Label>
                    <div className="rounded-md border">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                        disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1))}
                    />
                    </div>
                </div>

                <div className="space-y-4 md:col-span-2">
                  <div className="space-y-2">
                    <Label>Participants</Label>
                    <div className="relative">
                        <Input 
                            placeholder="Search participants..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-8"
                        />
                        <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    </div>
                    <ScrollArea className="h-48 w-full rounded-md border p-4">
                      <div className="space-y-2">
                         <div className="flex items-center space-x-2">
                            <Checkbox
                                id="select-all"
                                checked={areAllFilteredSelected}
                                onCheckedChange={(checked) => handleSelectAll(Boolean(checked))}
                                disabled={filteredParticipants.length === 0}
                            />
                            <label
                                htmlFor="select-all"
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                                Select All
                            </label>
                         </div>
                         <hr className="my-2"/>
                        {filteredParticipants.length > 0 ? (
                          filteredParticipants.map((participant) => {
                            const isSelected = selectedParticipants.includes(participant.name);
                            return (
                              <div key={participant.id} className="flex items-center space-x-2">
                                <Checkbox
                                  id={`participant-${participant.id}`}
                                  checked={isSelected}
                                  onCheckedChange={() => handleParticipantSelect(participant.name)}
                                />
                                <label
                                  htmlFor={`participant-${participant.id}`}
                                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                  {participant.name}
                                </label>
                              </div>
                            );
                          })
                        ) : (
                          <p className="text-center text-sm text-muted-foreground">No participants found.</p>
                        )}
                      </div>
                    </ScrollArea>
                  </div>
                  <div className="space-y-2">
                    <Label>Meeting Time</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="hour"
                        type="number"
                        min="1"
                        max="12"
                        placeholder="HH"
                        value={hour}
                        onChange={(e) => setHour(e.target.value)}
                        className="w-20"
                        aria-label="Hour"
                      />
                      <span className="text-muted-foreground">:</span>
                      <Input
                        id="minute"
                        type="number"
                        min="0"
                        max="59"
                        placeholder="MM"
                        value={minute}
                        onChange={(e) => {
                           const val = e.target.value;
                           if (val.length === 1 && parseInt(val,10) >= 0) {
                               setMinute(`0${val}`);
                           } else {
                               setMinute(val);
                           }
                        }}
                        className="w-20"
                        aria-label="Minute"
                      />
                      <Select value={ampm} onValueChange={setAmPm}>
                        <SelectTrigger className="w-[90px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="AM">AM</SelectItem>
                          <SelectItem value="PM">PM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>
                <Button onClick={handleScheduleMeeting} className="w-full mt-4" disabled={!isFormValid}>
                    <CalendarPlus className="mr-2 h-4 w-4" />
                    Schedule Meeting
                </Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
