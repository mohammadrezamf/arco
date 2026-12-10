import type { Metadata } from "next";
import { AdminDashboard, type AdminDashboardProps } from "./components";

export const metadata: Metadata = { title: "مدیریت" };
export const instant = false;

export default function AdminPage(props: AdminDashboardProps) {
  return <AdminDashboard {...props} />;
}
