"use client";

import { Outlet, Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="border-b border-border bg-primary shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            {/* Logo Space */}
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
              {/* Placeholder for logo - replace with actual logo */}
              <span className="text-xl font-bold text-white">L</span>
            </div>
            <Link
              to="/"
              className="text-2xl font-bold text-white hover:opacity-90 transition-opacity"
            >
              Dashboard
            </Link>
          </div>

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-white md:hidden hover:bg-white/10 p-2 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {sidebarOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } fixed inset-y-0 left-0 top-[57px] z-40 w-64 border-r border-border bg-white shadow-lg transition-transform duration-300 ease-in-out md:relative md:top-0 md:translate-x-0 md:shadow-none`}
        >
          <div className="space-y-1 p-4">
            <Link
              to="/escuelas"
              onClick={() => setSidebarOpen(false)}
              className={`block rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                isActive("/escuelas")
                  ? "bg-primary text-white shadow-sm"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              Escuelas
            </Link>
            <Link
              to="/areas"
              onClick={() => setSidebarOpen(false)}
              className={`block rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                isActive("/areas")
                  ? "bg-primary text-white shadow-sm"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              Áreas
            </Link>
            <Link
              to="/facultades"
              onClick={() => setSidebarOpen(false)}
              className={`block rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                isActive("/facultades")
                  ? "bg-primary text-white shadow-sm"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              Facultades
            </Link>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 top-[57px] z-30 bg-black/50 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
