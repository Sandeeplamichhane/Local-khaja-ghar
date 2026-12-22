import type { Metadata } from "next";
import { AdminPanel } from "@/components/admin/AdminPanel";
import { SignInForm } from "@/components/admin/SignInForm";
import { adminReady, isSignedIn } from "@/lib/auth";
import { liveMenu } from "@/lib/content";
import { readContent } from "@/lib/storage";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

// Never cached: every visit checks the sign-in.
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isSignedIn())) return <SignInForm ready={adminReady} />;
  const { content } = await readContent();
  return <AdminPanel menu={liveMenu(content)} offers={content.offers} gallery={content.gallery} />;
}
