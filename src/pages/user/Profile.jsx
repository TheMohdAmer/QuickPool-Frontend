import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api, { formatApiError } from "../../lib/api";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import {
  ArrowRight,
  CalendarDays,
  CarFront,
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  House,
  Info,
  LayoutGrid,
  LogOut,
  Mail,
  Pencil,
  Route,
  Search,
  X,
  UserRound,
} from "lucide-react";

const profileLinks = [
  {
    title: "My Profile",
    description: "View your personal details",
    to: "#personal-details",
    icon: UserRound,
    color: "text-blue-600",
    background: "bg-blue-50",
  },
  {
    title: "My Bookings",
    description: "Check and manage your bookings",
    to: "/rides/bookings",
    icon: CalendarDays,
    color: "text-violet-600",
    background: "bg-violet-50",
  },
  {
    title: "My Rides",
    description: "Manage the rides you offer",
    to: "/rides",
    icon: CarFront,
    color: "text-emerald-600",
    background: "bg-emerald-50",
  },
  {
    title: "Completed Trips",
    description: "Review your completed journeys",
    to: "/rides/completed",
    icon: Route,
    color: "text-cyan-600",
    background: "bg-cyan-50",
  },
  {
    title: "Find a Ride",
    description: "Search for a ride to your destination",
    to: "/rides/search",
    icon: Search,
    color: "text-orange-600",
    background: "bg-orange-50",
  },
  {
    title: "Help & Support",
    description: "Get help with Quick Services",
    to: "/#support",
    icon: CircleHelp,
    color: "text-purple-600",
    background: "bg-purple-50",
  },
  {
    title: "About Quick Services",
    description: "Learn about our services",
    to: "/#about",
    icon: Info,
    color: "text-slate-600",
    background: "bg-slate-100",
  },
];

const mobileNavigation = [
  { title: "Home", to: "/#home", icon: House },
  { title: "Services", to: "/#services", icon: LayoutGrid },
  { title: "About", to: "/#about", icon: Info },
  { title: "Profile", to: "/profile", icon: UserRound, active: true },
];

export default function Profile() {
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const userId = user?.userId ?? user?.id;
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const {
    data: loadedProfile,
    isLoading: isProfileLoading,
    isError: isProfileError,
  } = useQuery({
    queryKey: ["profile", userId],
    queryFn: async () => (await api.get("/users/me")).data,
    enabled: userId != null,
  });
  const profile = loadedProfile ?? user;
  const initials = user?.name
    ?.split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const roleLabel = user?.role
    ? user.role.charAt(0).toUpperCase() + user.role.slice(1).toLowerCase()
    : "Member";

  const signOut = () => {
    logout();
    navigate("/", { replace: true });
  };

  const startEditing = () => {
    setForm({
      name: profile?.name || "",
      email: profile?.email || "",
      phone: profile?.phone || "",
    });
    setEditing(true);
  };

  const cancelEditing = () => {
    setEditing(false);
  };

  const submitProfile = async (event) => {
    event.preventDefault();
    setSaving(true);

    try {
      const updatedProfile = await updateProfile({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
      });
      queryClient.setQueryData(["profile", userId], updatedProfile);
      setEditing(false);
      toast.success("Profile updated");
    } catch (error) {
      toast.error(formatApiError(error));
    } finally {
      setSaving(false);
    }
  };

  const updateForm = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-[#f1f6ff] px-3 pb-28 pt-4 text-[#10234b] sm:px-6 sm:pt-6 lg:pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-24 h-80 w-80 rounded-full bg-blue-200/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-[34rem] h-80 w-80 rounded-full bg-orange-100/70 blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl">
        <section className="relative overflow-hidden rounded-[1.8rem] bg-gradient-to-br from-[#218cf4] via-[#0864db] to-[#064ab9] px-5 py-6 text-white shadow-[0_20px_40px_-24px_rgba(9,65,161,0.65)] sm:px-8 sm:py-8">
          <div
            aria-hidden="true"
            className="absolute -right-12 -top-20 h-56 w-56 rounded-full border-[24px] border-white/10"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-8 h-48 w-48 rounded-full border-[20px] border-[#ff941c]/80"
          />
          <CarFront
            aria-hidden="true"
            className="absolute -right-3 bottom-2 h-36 w-36 text-white/[0.12] sm:right-6 sm:h-44 sm:w-44"
            strokeWidth={1.2}
          />

          <div className="relative flex items-center gap-4 sm:gap-6">
            <div className="grid h-24 w-24 shrink-0 place-items-center rounded-full border-[5px] border-white/90 bg-white/20 text-2xl font-extrabold shadow-lg sm:h-32 sm:w-32 sm:text-3xl">
              {initials || <UserRound className="h-10 w-10" />}
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-100 sm:text-xs">
                Your account
              </p>
              <h1 className="mt-1 truncate font-display text-2xl font-black tracking-tight sm:text-3xl">
                {user?.name || "Your Profile"}
              </h1>
              {user?.email && (
                <p className="mt-2 flex min-w-0 items-center gap-2 text-sm text-blue-50 sm:text-base">
                  <Mail className="h-4 w-4 shrink-0" />
                  <span className="truncate">{user.email}</span>
                </p>
              )}
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-800">
                <Check className="h-4 w-4" />
                {roleLabel} account
              </span>
            </div>
          </div>
          {user?.userId != null && (
            <p className="relative mt-5 text-xs font-medium text-white/75">
              Member ID: {user.userId}
            </p>
          )}
        </section>

        <section
          id="personal-details"
          aria-labelledby="personal-details-title"
          className="mt-5 scroll-mt-24 rounded-[1.8rem] border border-[#e2eaf5] bg-white p-5 shadow-[0_12px_30px_-20px_rgba(20,54,104,0.5)] sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-600">
                <UserRound className="h-5 w-5" />
              </span>
              <div>
                <h2 id="personal-details-title" className="font-display text-lg font-bold">
                  Personal details
                </h2>
                <p className="text-xs text-[#71809a] sm:text-sm">
                  Your account information
                </p>
              </div>
            </div>
            {!editing && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={startEditing}
                data-testid="profile-edit"
              >
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </Button>
            )}
          </div>
          {isProfileError && (
            <p role="alert" className="mt-4 text-sm text-red-600">
              Could not load the latest profile details. Showing the saved account information.
            </p>
          )}
          {editing ? (
            <form onSubmit={submitProfile} className="mt-5 space-y-4" data-testid="profile-edit-form">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="profile-name">Full name</Label>
                  <Input
                    id="profile-name"
                    required
                    maxLength={100}
                    value={form.name}
                    onChange={updateForm("name")}
                    className="mt-1.5"
                    autoComplete="name"
                    data-testid="profile-name-input"
                  />
                </div>
                <div>
                  <Label htmlFor="profile-email">Email address</Label>
                  <Input
                    id="profile-email"
                    type="email"
                    required
                    maxLength={150}
                    value={form.email}
                    onChange={updateForm("email")}
                    className="mt-1.5"
                    autoComplete="email"
                    data-testid="profile-email-input"
                  />
                </div>
                <div>
                  <Label htmlFor="profile-phone">Phone number</Label>
                  <Input
                    id="profile-phone"
                    type="tel"
                    required
                    maxLength={20}
                    value={form.phone}
                    onChange={updateForm("phone")}
                    className="mt-1.5"
                    autoComplete="tel"
                    data-testid="profile-phone-input"
                  />
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button type="submit" disabled={saving} data-testid="profile-save">
                  {saving ? "Saving..." : "Save changes"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={cancelEditing}
                  disabled={saving}
                  data-testid="profile-cancel"
                >
                  <X className="mr-2 h-4 w-4" />
                  Cancel
                </Button>
              </div>
            </form>
          ) : (
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="min-w-0">
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#71809a]">
                  Full name
                </dt>
                <dd className="mt-1 truncate text-sm font-bold text-[#17315f]">
                  {profile?.name || "Not provided"}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#71809a]">
                  Email address
                </dt>
                <dd className="mt-1 truncate text-sm font-bold text-[#17315f]">
                  {profile?.email || "Not provided"}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#71809a]">
                  Phone number
                </dt>
                <dd className="mt-1 truncate text-sm font-bold text-[#17315f]">
                  {profile?.phone || (isProfileLoading ? "Loading..." : "Not provided")}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#71809a]">
                  Account type
                </dt>
                <dd className="mt-1 text-sm font-bold text-[#17315f]">{roleLabel}</dd>
              </div>
              {userId != null && (
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#71809a]">
                    Member ID
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-[#17315f]">{userId}</dd>
                </div>
              )}
            </dl>
          )}
        </section>

        <section
          aria-label="Profile and account links"
          className="mt-5 overflow-hidden rounded-[1.8rem] border border-[#e2eaf5] bg-white/95 px-4 shadow-[0_12px_30px_-20px_rgba(20,54,104,0.5)] sm:px-6"
        >
          {profileLinks.map(({ title, description, to, icon: Icon, color, background }) => (
            <Link
              key={title}
              to={to}
              className="group flex min-h-[5rem] items-center gap-3 border-b border-[#e3eaf4] py-3 last:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1768db] sm:gap-4 sm:py-3.5"
              data-testid={`profile-link-${title.toLowerCase().replaceAll(" ", "-")}`}
            >
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${background} ${color}`}>
                <Icon className="h-5 w-5" strokeWidth={1.9} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-base font-bold text-[#10234b] sm:text-lg">
                  {title}
                </span>
                <span className="mt-0.5 block text-xs text-[#617391] sm:text-sm">
                  {description}
                </span>
              </span>
              <ChevronRight className="h-5 w-5 shrink-0 text-[#687998] transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </section>

        <button
          type="button"
          onClick={signOut}
          className="mt-5 flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl border border-red-300 bg-red-50/80 px-5 text-base font-bold text-red-600 transition hover:border-red-400 hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
          data-testid="profile-logout"
        >
          <LogOut className="h-5 w-5" />
          Log out
          <ArrowRight className="ml-1 h-4 w-4" />
        </button>

        <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-[#8290a7] lg:justify-start">
          <Clock3 className="h-3.5 w-3.5" />
          Manage your Car Pooling account in one place
        </p>
      </div>

      <nav
        aria-label="Quick Services mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-[#e1e9f4] bg-white/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_28px_-20px_rgba(16,54,111,0.45)] backdrop-blur-lg lg:hidden"
      >
        {mobileNavigation.map(({ title, to, icon: Icon, active }) => (
          <Link
            key={title}
            to={to}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl text-[10px] font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1768db] ${
              active
                ? "bg-[#e6efff] text-[#0754c7]"
                : "text-[#263d68] hover:bg-[#eff5ff]"
            }`}
          >
            <Icon className="h-5 w-5" strokeWidth={1.9} />
            {title}
          </Link>
        ))}
      </nav>
    </div>
  );
}
