import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Button } from "./ui/button";
import {
  Bell,
  Car,
  CircleHelp,
  Home,
  Layers,
  Menu,
  Search,
  TicketCheck,
  CircleUserRound,
  Plus,
  Users,
  IndianRupee,
  Info,
  LayoutGrid,
  X,
} from "lucide-react";

const linkBase =
  "inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

function NavigationLinks({
  isAdmin,
  isQuickPoolRide,
  isServicesHome,
  isLoggedIn,
  compact,
}) {
  const testId = (name) => `${compact ? "mobile-" : ""}nav-${name}`;
  const routeClass = ({ isActive }) =>
    `${linkBase} ${
      isActive
        ? "bg-primary/10 text-primary"
        : "text-foreground/70 hover:bg-muted hover:text-foreground"
    }`;
  const anchorClass =
    `${linkBase} text-foreground/70 hover:bg-muted hover:text-foreground`;

  return (
    <nav
      aria-label={compact ? "Mobile navigation" : "Main navigation"}
      className={
        compact
          ? "flex min-w-0 flex-wrap gap-1 border-t border-border/70 px-1 py-2 lg:hidden"
          : "hidden items-center justify-center gap-1 lg:flex"
      }
    >
      {isServicesHome && (
        <>
          <a href="#services" className={anchorClass}>Services</a>
          <a href="#why-quick-services" className={anchorClass}>About</a>
        </>
      )}
      {isQuickPoolRide && isLoggedIn && !isAdmin && (
        <>
          <NavLink to="/rides/search" className={routeClass} data-testid={testId("search-rides")}>
            <Search className="h-4 w-4" />
            Search rides
          </NavLink>
          <NavLink to="/rides/bookings" className={routeClass} data-testid={testId("my-bookings")}>
            <TicketCheck className="h-4 w-4" />
            My bookings
          </NavLink>
          <NavLink to="/rides" className={routeClass} data-testid={testId("my-rides")}>
            <Car className="h-4 w-4" />
            My rides
          </NavLink>
          <NavLink to="/rides/new" className={routeClass} data-testid={testId("publish-ride")}>
            <Plus className="h-4 w-4" />
            Offer a ride
          </NavLink>
        </>
      )}
      {isQuickPoolRide && isAdmin && (
        <>
          <NavLink to="/admin" className={routeClass} data-testid={testId("admin-users")}>
            <Users className="h-4 w-4" />
            Users
          </NavLink>
          <NavLink to="/admin/rides" className={routeClass} data-testid={testId("admin-rides")}>
            <Car className="h-4 w-4" />
            Rides
          </NavLink>
          <NavLink to="/admin/bookings" className={routeClass} data-testid={testId("admin-bookings")}>
            <TicketCheck className="h-4 w-4" />
            Bookings
          </NavLink>
          <NavLink to="/admin/fares" className={routeClass} data-testid={testId("admin-fares")}>
            <IndianRupee className="h-4 w-4" />
            Fare limits
          </NavLink>
        </>
      )}
      {isQuickPoolRide && !isLoggedIn && (
        <>
          <a href="#how" className={anchorClass}>How it works</a>
          <a href="#features" className={anchorClass}>Features</a>
        </>
      )}
    </nav>
  );
}

function ProfileButton({ user, isAdmin, active = false, brand = false }) {
  const navigate = useNavigate();
  const initials = user?.name
    ?.split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <button
      type="button"
      onClick={() => navigate("/profile")}
      className={
        brand
          ? "flex min-w-0 items-center gap-2 rounded-full p-1.5 text-[#132c63] transition hover:bg-[#eff5ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1768db]"
          : "flex min-w-0 items-center gap-2 rounded-full p-1.5 text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      }
      aria-label="View profile"
      aria-current={active ? "page" : undefined}
      data-testid="header-profile-button"
    >
      <span
        className={
          brand
            ? "grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0754c7] text-sm font-bold text-white shadow-sm"
            : "grid h-9 w-9 shrink-0 place-items-center rounded-full bg-secondary text-xs font-bold text-primary"
        }
      >
        {initials || <CircleUserRound className="h-4 w-4" />}
      </span>
      <span className="hidden min-w-0 sm:block">
        <span className="block max-w-36 truncate text-left text-sm font-bold leading-tight">
          {user.name}
        </span>
        <span className={brand ? "block text-left text-xs text-[#617391]" : "block text-left text-xs text-muted-foreground"}>
          {isAdmin ? "Administrator" : "Car Pooling member"}
        </span>
      </span>
    </button>
  );
}

function QuickServicesHeader({ user, isProfilePage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const homeHref = (section) => (isProfilePage ? `/#${section}` : `#${section}`);
  const isAdmin = user?.role?.toLowerCase() === "admin";

  return (
    <header
      className="sticky top-0 z-50 border-b border-[#e4ebf6] bg-white/95 shadow-[0_3px_16px_-12px_rgba(16,54,111,0.35)] backdrop-blur-xl"
      data-testid="app-header"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-7 lg:px-10">
        <div className="grid h-[62px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full bg-[#f0f5ff] text-[#123f98] shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1768db] lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="quick-services-mobile-menu"
            data-testid="services-menu-toggle"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link
            to="/"
            className="flex min-w-0 items-center gap-2"
            data-testid="brand-link"
          >
            <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0754c7] font-display text-xl font-black text-white shadow-sm">
              Q
              <span className="absolute bottom-1 right-1 h-2.5 w-1.5 rotate-[-35deg] rounded-full bg-[#ff941c]" />
            </span>
            <span className="truncate font-display text-[1.05rem] font-black tracking-tight sm:text-xl">
              <span className="text-[#0754c7]">Quick</span>{" "}
              <span className="text-[#f4761b]">Services</span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-2 lg:flex">
            <a href={homeHref("home")} className="inline-flex items-center gap-2 rounded-full bg-[#0754c7] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-900/20">
              <Home className="h-4 w-4" />
              Home
            </a>
            <a href={homeHref("services")} className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-[#263d68] transition hover:bg-[#eff5ff]">
              <LayoutGrid className="h-4 w-4" />
              Services
            </a>
            <a href={homeHref("about")} className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-[#263d68] transition hover:bg-[#eff5ff]">
              <Info className="h-4 w-4" />
              About
            </a>
            <a href={homeHref("support")} className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-[#263d68] transition hover:bg-[#eff5ff]">
              <CircleHelp className="h-4 w-4" />
              Support
            </a>
          </nav>

          <div className="flex items-center justify-end gap-2 sm:gap-3">
            {user && (
              <>
                <Link
                  to="/rides/bookings"
                  className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full text-[#132c63] transition hover:bg-[#eff5ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1768db]"
                  aria-label="View bookings"
                  title="View bookings"
                  data-testid="header-bookings"
                >
                  <Bell className="h-5 w-5" />
                </Link>
                <ProfileButton
                  user={user}
                  isAdmin={isAdmin}
                  active={isProfilePage}
                  brand
                />
              </>
            )}
          </div>
        </div>
      </div>

      {menuOpen && (
        <div
          id="quick-services-mobile-menu"
          className="absolute inset-x-3 top-full rounded-2xl border border-[#dce6f4] bg-white p-3 shadow-xl lg:hidden"
        >
          <nav aria-label="Mobile menu" className="grid gap-1">
            {[
              { label: "Home", href: homeHref("home"), icon: Home },
              { label: "Services", href: homeHref("services"), icon: LayoutGrid },
              { label: "About", href: homeHref("about"), icon: Info },
              { label: "Support", href: homeHref("support"), icon: CircleHelp },
            ].map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#263d68] transition hover:bg-[#eff5ff]"
              >
                <Icon className="h-4 w-4 text-[#0754c7]" />
                {label}
              </a>
            ))}
            {user && !isAdmin && (
              <>
                <Link
                  to="/rides/bookings"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#263d68] transition hover:bg-[#eff5ff]"
                >
                  <TicketCheck className="h-4 w-4 text-[#0754c7]" />
                  My bookings
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}

export default function AppHeader() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const isAdmin = user?.role?.toLowerCase() === "admin";
  const isServicesHome = pathname === "/";
  const isProfilePage = pathname === "/profile";
  const isServicePreview = [
    "/tours-travels",
    "/farmhouse-bookings",
    "/courier-parcel",
  ].includes(pathname);
  const isAuthPage = pathname === "/login" || pathname === "/register";
  const isQuickPoolRide =
    !isServicesHome && !isServicePreview && !isAuthPage && !isProfilePage;
  const BrandIcon = isQuickPoolRide ? Car : Layers;
  const showNavigation = isServicesHome || isQuickPoolRide;

  if (isServicesHome || (isProfilePage && !isAdmin)) {
    return (
      <QuickServicesHeader
        user={user}
        isProfilePage={isProfilePage}
      />
    );
  }

  return (
    <header
      className="sticky top-0 z-50 border-b border-border bg-white/95 shadow-sm backdrop-blur-xl"
      data-testid="app-header"
    >
      <div className="mx-auto max-w-[1600px] px-3 sm:px-6 lg:px-8">
        <div className="grid min-h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Link
              to="/"
              className="group flex min-w-0 items-center gap-2"
              data-testid="brand-link"
            >
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground transition-transform group-hover:scale-105">
                <BrandIcon className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <span className="truncate font-display text-base font-black tracking-tight sm:text-xl">
                {isQuickPoolRide ? "Car Pooling" : "Quick Services"}
              </span>
            </Link>
          </div>

          {showNavigation && (
            <NavigationLinks
              isAdmin={isAdmin}
              isQuickPoolRide={isQuickPoolRide}
              isServicesHome={isServicesHome}
              isLoggedIn={Boolean(user)}
            />
          )}

          <div className="flex items-center justify-end gap-2">
            {user && (
              <ProfileButton
                user={user}
                isAdmin={isAdmin}
                active={isProfilePage}
              />
            )}

            {!user && isQuickPoolRide && (
              <>
                <Button
                  variant="ghost"
                  className="rounded-full"
                  onClick={() => navigate("/login")}
                  data-testid="header-login-btn"
                >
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
            {!user && isServicesHome && (
              <Button
                onClick={() => navigate("/quickpoolride")}
                className="rounded-full bg-primary px-3 hover:bg-primary/90 sm:px-5"
                data-testid="header-explore-quickpoolride"
              >
                Explore
                <span className="hidden sm:inline sm:ml-1">Car Pooling</span>
              </Button>
            )}
            {!user && isServicePreview && (
              <Button
                variant="outline"
                onClick={() => navigate("/")}
                className="rounded-full"
              >
                Browse services
              </Button>
            )}
          </div>
        </div>

        {showNavigation && (
          <NavigationLinks
            isAdmin={isAdmin}
            isQuickPoolRide={isQuickPoolRide}
            isServicesHome={isServicesHome}
            isLoggedIn={Boolean(user)}
            compact
          />
        )}
      </div>
    </header>
  );
}
