

'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, LabelList, Cell } from 'recharts';
import { format, parse, isAfter, addDays, isBefore, startOfToday, subDays } from 'date-fns';
import { useMemo } from "react";
import type { Project } from "./project-list";

interface ChartData {
  name: string;
  dueDate: number;
  label: string;
  fill: string;
}

export function ProjectTimelineChart({ projects }: { projects: Project[] }) {
  const chartData = useMemo(() => {
    const today = startOfToday();
    const sevenDaysFromNow = addDays(today, 7);

    return projects
      .filter(p => p.dueDate)
      .map(p => {
        const dueDate = parse(p.dueDate!, 'MMM dd, yyyy', new Date());
        const isOverdue = isBefore(dueDate, today);
        const isDueSoon = isAfter(dueDate, today) && isBefore(dueDate, sevenDaysFromNow);
        
        return {
          name: p.name,
          dueDate: dueDate.getTime(),
          label: format(dueDate, 'MMM dd'),
          fill: isOverdue || isDueSoon ? 'hsl(var(--destructive))' : 'hsl(var(--primary))'
        }
      })
      .sort((a, b) => a.dueDate - b.dueDate);
  }, [projects]);

  if (chartData.length === 0) {
    return null;
  }

  const today = startOfToday();
  const sixtyDaysFromNow = addDays(today, 60);

  const domain = useMemo(() => {
    if (chartData.length === 0) {
      return [subDays(today, 10).getTime(), addDays(today, 60).getTime()];
    }
    const dueDates = chartData.map(d => d.dueDate);
    const minDate = Math.min(...dueDates);
    const maxDate = Math.max(...dueDates);

    const start = isAfter(minDate, subDays(today, 10)) ? subDays(today, 10).getTime() : minDate;
    const end = isBefore(maxDate, sixtyDaysFromNow) ? sixtyDaysFromNow.getTime() : maxDate;

    return [start, end];
  }, [chartData, today]);


  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Projects Timeline</CardTitle>
        <CardDescription>Upcoming dates for active projects. Projects overdue or due within 7 days are marked in red.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{}} className="h-[250px] w-full">
          <BarChart layout="vertical" data={chartData} margin={{ top: 5, right: 40, left: 120, bottom: 5 }}>
            <CartesianGrid horizontal={false} strokeDasharray="3 3" />
            <XAxis type="number" dataKey="dueDate" domain={domain} tickFormatter={(tick) => format(new Date(tick), 'MMM dd')} scale="time" />
            <YAxis type="category" dataKey="name" width={150} tick={{ width: 150, textAnchor: 'end', fontSize: 12 }} />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  formatter={(value) => format(new Date(value as number), 'MMM dd, yyyy')}
                  labelClassName="font-bold"
                />
              }
            />
            <Bar dataKey="dueDate" layout="vertical" radius={4}>
               <LabelList dataKey="label" position="right" offset={10} className="fill-foreground font-medium" />
               {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

    