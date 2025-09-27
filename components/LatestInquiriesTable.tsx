'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"

type Inquiry = {
  client: string
  eventType: string
  location: string
  deadline: string
  status: 'PENDING' | 'CONFIRMED'
}

// ✅ Type your statusColor map so TS knows the value type
const statusColor: Record<Inquiry["status"], "default" | "outline" | "secondary" | "destructive"> = {
  PENDING: "outline",
  CONFIRMED: "default",
}

const inquiries: Inquiry[] = [
  {
    client: "Zohaaa",
    eventType: "Wedding",
    location: "Mr. Lucio Sisco",
    deadline: "Tomorrow",
    status: "PENDING",
  },
  {
    client: "Neha",
    eventType: "Wedding",
    location: "Mr. Lucio Feeney",
    deadline: "In 2 Days",
    status: "CONFIRMED",
  },
  {
    client: "Esha",
    eventType: "Birthday",
    location: "Jeramie Schimmel",
    deadline: "5 Days Ago",
    status: "PENDING",
  },
  {
    client: "Anza",
    eventType: "Wedding",
    location: "Marco Blick",
    deadline: "6 Days Ago",
    status: "PENDING",
  },
  {
    client: "Malaika",
    eventType: "Wedding",
    location: "Iva Hansen I",
    deadline: "17 Days Ago",
    status: "PENDING",
  },
]

export default function LatestInquiriesTable() {
  return (
    <div className="p-2 ">
      <h2 className="text-lg font-semibold mb-4">Latest Inquiries</h2>
      <ScrollArea className="w-full max-h-[300px]">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Client</TableHead>
              <TableHead>Event Type</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Deadline</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inquiries.map((inq, index) => (
              <TableRow key={index}>
                <TableCell>{inq.client}</TableCell>
                <TableCell>{inq.eventType}</TableCell>
                <TableCell>{inq.location}</TableCell>
                <TableCell>{inq.deadline}</TableCell>
                <TableCell>
                  <Badge variant={statusColor[inq.status]}>
                    {inq.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ScrollArea>
    </div>
  )
}
