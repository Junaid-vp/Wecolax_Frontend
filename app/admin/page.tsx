import type { Metadata } from "next";
import { AdminConsole } from "@/components/admin/admin-console";

export const metadata: Metadata = {
  title: "Admin Console | WeColax",
  description: "WeColax platform operations, settings, verification, chats, and dispute console.",
};

export default function AdminPage() {
  return <AdminConsole />;
}
