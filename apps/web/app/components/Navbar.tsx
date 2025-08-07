"use client";

import { usePathname } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { logout } from "../utils/logout";

export default function Navbar() {
  const { isAuthenticated } = useAuth();
  const pathname = usePathname();

  if (!isAuthenticated || pathname.startsWith("/auth")) return null;

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white border-b shadow-sm">
      <h1 className="text-xl font-bold text-gray-800">Media Vault</h1>
      <div className="relative group">
        <button className="text-sm text-gray-700 hover:underline">
          Settings ⚙️
        </button>
        <div className="absolute right-0 z-50 hidden w-40 mt-2 bg-white border rounded shadow-lg group-hover:block">
          <button
            onClick={logout}
            className="block w-full px-4 py-2 text-sm text-left hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
