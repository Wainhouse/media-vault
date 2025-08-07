"use client";

import { usePathname } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { logout } from "../utils/logout";
import { useState, useRef, useEffect } from "react";

export default function Navbar() {
  const { isAuthenticated } = useAuth();
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!isAuthenticated || pathname.startsWith("/auth")) return null;

  return (
    <header className="border-b shadow-md bg-white/90 backdrop-blur-sm border-slate-200">
      <div className="flex items-center justify-between px-6 py-4 mx-auto max-w-7xl">
        <h1 className="text-2xl font-semibold text-gray-800">📦 Media Vault</h1>

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 transition bg-gray-100 rounded-md hover:bg-gray-200"
          >
            ⚙️ Settings
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 z-50 w-40 mt-2 bg-white border border-gray-200 rounded-md shadow-lg">
              <button
                onClick={logout}
                className="w-full px-4 py-2 text-sm text-left transition hover:bg-gray-100"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
