import { type Metadata } from "next";
import { AdminLoginForm } from "./form";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false },
};

export default function AdminLoginPage() {
  return <AdminLoginForm />;
}
