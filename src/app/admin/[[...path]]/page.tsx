import AdminPortal from "@/components/admin/AdminPortal";
import { Suspense } from "react";
import { notFound } from "next/navigation";

export const metadata = {
  title: "Admin | ANH COFFEE",
  robots: { index: false, follow: false },
};

// Temporarily disabled — client isn't using this feature yet. Flip back to
// true to re-enable; the UI-only mock underneath is untouched.
const ADMIN_ENABLED = false;

export default function AdminPage() {
  if (!ADMIN_ENABLED) notFound();

  return (
    <Suspense fallback={<main className="min-h-screen flex items-center justify-center bg-surface-container-low">Loading administration…</main>}>
      <AdminPortal />
    </Suspense>
  );
}
