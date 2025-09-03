import type * as React from "react";
import {
  Bell,
  Bookmark,
  Hash,
  Home,
  Mail,
  MoreHorizontal,
  User,
  Users,
  Feather,
} from "lucide-react";
import { Button } from "@/shared/ui/kit/button";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/shared/ui/kit/sidebar";
import TwitterSidebarFooter from "./TwitterSidebarFooter";

const navItems = [
  {
    title: "Home",
    url: "#",
    icon: Home,
  },
  {
    title: "Explore",
    url: "#",
    icon: Hash,
  },
  {
    title: "Notifications",
    url: "#",
    icon: Bell,
    badge: 3,
  },
  {
    title: "Messages",
    url: "#",
    icon: Mail,
    badge: 1,
  },
  {
    title: "Bookmarks",
    url: "#",
    icon: Bookmark,
  },
  {
    title: "Communities",
    url: "#",
    icon: Users,
  },
  {
    title: "Profile",
    url: "#",
    icon: User,
  },
  {
    title: "More",
    url: "#",
    icon: MoreHorizontal,
  },
];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="sidebar" side="left" {...props} className="relative">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
          <div className="flex aspect-square size-8 items-center justify-center rounded-full bg-blue-500 text-white">
            <Feather className="size-4" />
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild size="lg" className="h-12">
                    <a href={item.url} className="flex items-center gap-4">
                      <item.icon className="size-6" />
                      <span className="text-xl font-normal">{item.title}</span>
                      {item.badge && (
                        <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-xs text-white">
                          {item.badge}
                        </span>
                      )}
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <div className="px-4 py-4">
          <Button className="w-full rounded-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 text-lg">
            Tweet
          </Button>
        </div>
      </SidebarContent>

      <TwitterSidebarFooter />
      <SidebarRail />
    </Sidebar>
  );
}
