import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "./ui/dropdown-menu";
import { Car, LogOut, User as UserIcon, LayoutDashboard, Menu } from "lucide-react";

const linkBase = "text-sm font-medium transition-colors";
const linkClass = ({ isActive }) =>
  `${linkBase} ${isActive ? "text-primary" : "text-foreground/70 hover:text-foreground"}`;

export default function AppHeader() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const dashboardPath =
    user && user.role === "admin"
      ? "/admin"
      : user && user.role === "driver"
      ? "/driver"
      : user && user.role === "passenger"
      ? "/passenger"
      : "/login";

  return (
    <header
      className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-white/50 shadow-sm"
      data-testid="app-header"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group" data-testid="brand-link">
          <div className="w-9 h-9 rounded-lg bg-primary text-primary-foreground grid place-items-center rotate-3 group-hover:rotate-0 transition-transform">
            <Car className="w-5 h-5" strokeWidth={1.75} />
          </div>
          <span className="font-display text-xl font-black tracking-tighter">QuickPoolRide</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {!user && (
            <>
              <a href="#how" className={linkBase + " text-foreground/70 hover:text-foreground"}>How it works</a>
              <a href="#features" className={linkBase + " text-foreground/70 hover:text-foreground"}>Features</a>
            </>
          )}
          {user && user.role === "passenger" && (
            <>
              <NavLink to="/passenger" className={linkClass} data-testid="nav-search-rides">Search rides</NavLink>
              <NavLink to="/passenger/bookings" className={linkClass} data-testid="nav-my-bookings">My bookings</NavLink>
            </>
          )}
          {user && user.role === "driver" && (
            <>
              <NavLink to="/driver" className={linkClass} data-testid="nav-my-rides">My rides</NavLink>
              <NavLink to="/driver/new" className={linkClass} data-testid="nav-publish-ride">Publish ride</NavLink>
            </>
          )}
          {user && user.role === "admin" && (
            <>
              <NavLink to="/admin" className={linkClass} data-testid="nav-admin-users">Users</NavLink>
              <NavLink to="/admin/rides" className={linkClass} data-testid="nav-admin-rides">Rides</NavLink>
              <NavLink to="/admin/bookings" className={linkClass} data-testid="nav-admin-bookings">Bookings</NavLink>
              <NavLink to="/admin/fares" className={linkClass} data-testid="nav-admin-fares">Fare limits</NavLink>
            </>
          )}
        </nav>

        <div className="flex items-center gap-2">
          {!user && (
            <>
              <Button variant="ghost" className="rounded-full" onClick={() => navigate("/login")} data-testid="header-login-btn">
                Log in
              </Button>
              <Button
                onClick={() => navigate("/register")}
                className="rounded-full bg-primary hover:bg-primary/90"
                data-testid="header-signup-btn"
              >
                Get started
              </Button>
            </>
          )}
          {user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="rounded-full gap-2" data-testid="user-menu-btn">
                  <UserIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">{user.name}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-white border border-border shadow-lg w-56">
                <DropdownMenuLabel>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{user.role}</div>
                  <div className="font-semibold">{user.name}</div>
                  <div className="text-xs text-muted-foreground">{user.email}</div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate(dashboardPath)} data-testid="menu-dashboard">
                  <LayoutDashboard className="w-4 h-4 mr-2" /> Dashboard
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => { logout(); navigate("/"); }} data-testid="menu-logout">
                  <LogOut className="w-4 h-4 mr-2" /> Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </header>
  );
}
