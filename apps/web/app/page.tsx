"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./context/AuthContext"; // ✅ import context

export default function Home() {
  const router = useRouter();
  const { isAuthenticated } = useAuth(); // ✅ use context

  useEffect(() => {
    if (isAuthenticated === null) return; // Wait for hydration
    if (isAuthenticated) {
      router.replace("/files");
    } else {
      router.replace("/auth");
    }
  }, [isAuthenticated, router]);

  return null; // or a spinner if you like
}
