"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "./AuthProvider";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    if (!loading) {
      // Check if we are on the auth page
      const isAuthPage = pathname === "/auth" || pathname === "/auth/";
      
      if (!user && !isAuthPage) {
        router.push("/auth");
      }
      setIsChecking(false);
    }
  }, [user, loading, router, pathname]);

  if (loading || (isChecking && !user && pathname !== "/auth" && pathname !== "/auth/")) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500" />
          <p className="text-slate-400 font-medium animate-pulse">Loading adventure...</p>
        </div>
      </div>
    );
  }

  // If we are on the auth page and user is NOT logged in, we should show the children (which is the AuthPage)
  // If we are on the auth page and user IS logged in, AuthPage itself handles the redirect to /
  return <>{children}</>;
}
