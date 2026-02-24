import { NavLink, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { 
  LayoutDashboard, 
  Clock, 
  History, 
  Info, 
  User, 
  Target, 
  BookOpen,
  LogOut,
  Settings,
  HelpCircle,
  Bookmark,
  Bell,
  TrendingUp,
  FileText,
  Sparkles,
  MessageSquare,
  Award
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";

const menuItems = [
  { title: "Overview", url: "/dashboard", icon: LayoutDashboard },
  { title: "Recent Activities", url: "/dashboard?tab=activities", icon: Clock },
  { title: "History", url: "/dashboard?tab=history", icon: History },
  { title: "Bookmarks", url: "/dashboard?tab=bookmarks", icon: Bookmark },
  { title: "Profile", url: "/dashboard?tab=profile", icon: User },
  { title: "Progress", url: "/dashboard?tab=progress", icon: TrendingUp },
  { title: "Notifications", url: "/dashboard?tab=notifications", icon: Bell },
  { title: "Settings", url: "/dashboard?tab=settings", icon: Settings },
  { title: "About", url: "/dashboard?tab=about", icon: Info },
  { title: "Help", url: "/dashboard?tab=help", icon: HelpCircle },
];

const quickActions = [
  { title: "Career Quiz", url: "/test", icon: Target },
  { title: "Skill Assessment", url: "/skill-assessment", icon: Award },
  { title: "Resume Builder", url: "/resume-builder", icon: FileText },
  { title: "AI Recommendations", url: "/ai-recommendations", icon: Sparkles },
  { title: "Give Feedback", url: "/feedback", icon: MessageSquare },
];

export function DashboardSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const { signOut, user } = useAuth();
  const collapsed = state === "collapsed";

  const isActive = (url: string) => {
    if (url === "/dashboard" && !location.search) return location.pathname === "/dashboard";
    if (url.includes("?tab=")) {
      const tab = new URLSearchParams(url.split("?")[1]).get("tab");
      const currentTab = new URLSearchParams(location.search).get("tab");
      return currentTab === tab;
    }
    return location.pathname === url;
  };

  return (
    <Sidebar collapsible="icon" className="border-r border-border">
      <SidebarHeader className="p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold">
              {user?.email?.[0]?.toUpperCase() || "U"}
            </span>
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-foreground truncate">
                {user?.email?.split("@")[0]}
              </p>
              <p className="text-xs text-muted-foreground">Student</p>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Dashboard</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <NavLink to={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Quick Actions</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {quickActions.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={() => signOut()} className="text-destructive hover:text-destructive">
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
