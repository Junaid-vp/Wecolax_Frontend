import {
  Briefcase,
  Building2,
  ClipboardList,
  Compass,
  LayoutGrid,
  MessageSquare,
  UserCircle2,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { UserRole } from "@/lib/api";
import type { DockTabId } from "@/stores/auth-store";

export interface DockTabItem {
  id: DockTabId;
  label: string;
  icon: LucideIcon;
}

export const DOCK_TABS_BY_ROLE: Record<UserRole, DockTabItem[]> = {
  business: [
    { id: "home", label: "Home", icon: LayoutGrid },
    { id: "requirements", label: "Requirements", icon: ClipboardList },
    { id: "projects", label: "Projects", icon: Briefcase },
    { id: "professionals", label: "Professionals", icon: Users },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "profile", label: "Profile", icon: Building2 },
  ],
  creator: [
    { id: "home", label: "Home", icon: LayoutGrid },
    { id: "discover", label: "Discover", icon: Compass },
    { id: "projects", label: "Projects", icon: Briefcase },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "profile", label: "Profile", icon: UserCircle2 },
  ],
};
