import { redirect } from "next/navigation";
import { getAdminUser } from "@/lib/auth";

export default async function AdminPage() {
  const user = await getAdminUser();
  
  if (user) {
    redirect("/admin/dashboard");
  } else {
    redirect("/admin/login");
  }
}
