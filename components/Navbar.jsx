"use client";

import { useSession, signOut } from "next-auth/react";
import toast from "react-hot-toast";

export default function Navbar() {
  const { data: session } = useSession();

  if (!session) return null;

  const initials =
    session.user.name
      ?.split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase() || "U";

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur
                    border-b shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-3
                      flex items-center justify-between">

        {/* LEFT: Branding */}
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-blue-600
                          text-white flex items-center justify-center
                          font-bold">
            N
          </div>
          <span className="text-lg font-semibold tracking-tight">
            NotesApp
          </span>
        </div>

        {/* RIGHT: User Info + Logout */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gray-200
                            flex items-center justify-center
                            text-sm font-semibold text-gray-700">
              {initials}
            </div>
            <span className="hidden sm:block text-sm font-medium">
              {session.user.name}
            </span>
          </div>

          <button
            onClick={() => {
              toast.success("Logged out");
              signOut({ callbackUrl: "/login" });
            }}
            className="text-sm font-medium text-red-600
                       hover:text-red-700
                       transition cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
