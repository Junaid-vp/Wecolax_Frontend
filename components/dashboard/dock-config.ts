import {
  Briefcase,
  Building2,
  Compass,
  LayoutGrid,
  Megaphone,
  MessageSquare,
  UserCircle2,
  Users,
  Wallet,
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
    { id: "campaigns", label: "Campaigns", icon: Megaphone },
    { id: "creators", label: "Creators", icon: Users },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "profile", label: "Profile", icon: Building2 },
  ],
  creator: [
    { id: "home", label: "Home", icon: LayoutGrid },
    { id: "discover", label: "Discover", icon: Compass },
    { id: "bookings", label: "Bookings", icon: Briefcase },
    { id: "earnings", label: "Earnings", icon: Wallet },
    { id: "profile", label: "Profile", icon: UserCircle2 },
  ],
};
