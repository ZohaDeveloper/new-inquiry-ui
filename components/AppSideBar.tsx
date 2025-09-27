import {  CalendarCheck2, ChevronUp, Home, Inbox, Locate, TagIcon, User2, Users } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
 
} from "@/components/ui/sidebar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"
import Link from "next/link"

// Menu items.
const items = [
  {
    title: "Dashboard",
    url: "/",
    icon: Home,
  },
  {
    title: "Inquiries",
    url: "/inquiries",
    icon: Inbox,
  },
  {
    title: "Users",
    url: "/users",
    icon: Users,
  },
  {
    title: "Locations",
    url: "/locations",
    icon: Locate,
  },
  {
    title: "Attributes",
    url: "/attributes",
    icon: TagIcon,
  },
  {
    title: "Event",
    url: "/event",
    icon: CalendarCheck2,
  },
]

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
        {/* <SidebarHeader className="font-semibold">Inquiry Management System</SidebarHeader> */}
        <SidebarHeader className="font-semibold overflow-hidden text-ellipsis whitespace-nowrap transition-all duration-300 p-6">
  <span className="block data-[state=collapsed]:hidden">
    Inquiry Management System
  </span>
  <span className="hidden data-[state=collapsed]:block">
    IMS
  </span>
</SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

       <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton>
                    <User2 />ZOHA
                    <ChevronUp className="ml-auto" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  side="top"
                  className="w-[--radix-popper-anchor-width]"
                >
                 <DropdownMenuItem>
                    <span>Sign out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
    </Sidebar>
  )
}