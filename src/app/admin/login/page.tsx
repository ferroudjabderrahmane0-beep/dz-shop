import { getServerLocale } from "@/lib/locale-server";
import { AdminLoginClient } from "@/components/AdminLoginClient";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const locale = await getServerLocale();
  return <AdminLoginClient locale={locale} />;
}
