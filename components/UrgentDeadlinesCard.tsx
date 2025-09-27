"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle } from "lucide-react";

type Inquiry = {
  id: string;
  client: string;
  eventType: string;
  location: string;
  deadline: string;
  status: "PENDING" | "CONFIRMED" | "CANCELLED";
};

// sample data — replace with props or fetched data
const sample: Inquiry[] = [
  {
    id: "1",
    client: "Ali",
    eventType: "Wedding",
    location: "Mr. Lucio Feeney",
    deadline: "Tomorrow",
    status: "PENDING",
  },
];

export default function UrgentDeadlinesCard({ data = sample }: { data?: Inquiry[] }) {
  return (
    <Card className="rounded-lg shadow-sm">
      <CardHeader className="flex items-center gap-3">
        <AlertTriangle className="h-5 w-5 text-red-500" />
        <CardTitle className="text-base font-semibold">Urgent Deadlines</CardTitle>
      </CardHeader>

      <CardContent className="p-0">
        {/* table wrapper keeps header visible and allows horizontal scroll on small screens */}
        <div className="w-full overflow-x-auto">
          <Table className="min-w-[640px]">
            <TableHeader>
              <TableRow className="bg-transparent">
                <TableHead>Client</TableHead>
                <TableHead>Event Type</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Deadline</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {data.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-6 text-sm text-muted-foreground">
                    No urgent deadlines
                  </TableCell>
                </TableRow>
              ) : (
                data.map((row) => (
                  <TableRow key={row.id} className="hover:bg-muted/30">
                    <TableCell className="font-medium">{row.client}</TableCell>
                    <TableCell>{row.eventType}</TableCell>
                    <TableCell className="truncate max-w-[200px]">{row.location}</TableCell>
                    <TableCell>{row.deadline}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="px-2 py-1 text-xs">
                        {row.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* optional empty space like in your screenshot */}
        <div className="min-h-[120px]" />
      </CardContent>
    </Card>
  );
}
