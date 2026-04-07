"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { isAuthenticated } from "@/lib/api";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [checking, setChecking] = useState<boolean>(true);

  useEffect(() => {
    const isLoginPage = pathname === "/admin/login";
    const authenticated = isAuthenticated();

    if (!authenticated && !isLoginPage) {
      router.replace("/admin/login");
      return;
    }

    if (authenticated && isLoginPage) {
      router.replace("/admin/dashboard");
      return;
    }

    setChecking(false);
  }, [pathname, router]);

  if (checking) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-stone-200 border-t-emerald-600 rounded-full animate-spin" />
          <p className="text-stone-400 text-sm">
            Checking authentication...
          </p>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}