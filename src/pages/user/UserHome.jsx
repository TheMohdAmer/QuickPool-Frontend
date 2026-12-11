import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import api from "../../lib/api";

import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

import {
  Search,
  Car,
  CalendarDays,
  Route,
  MapPin,
  ArrowRight,
  TicketCheck,
  Clock3,
  Sparkles,
  Plus,
  ShieldCheck,
  Leaf,
} from "lucide-react";

function formatDate(value) {
  if (!value) return "Date to be confirmed";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function UserHome() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const bookings = useQuery({
    queryKey: ["dashboard-bookings"],
    queryFn: async () => (await api.get("/bookings/me")).data,
  });

  const rides = useQuery({
    queryKey: ["dashboard-rides"],
    queryFn: async () => (await api.get("/rides/me")).data,
  });

  const bookingList = Array.isArray(bookings.data) ? bookings.data : [];
  const rideList = Array.isArray(rides.data) ? rides.data : [];
  const firstName = user?.name?.trim().split(/\s+/)[0] || "traveller";

  const activeBookings = bookingList.filter(
    (booking) =>
      String(booking.status || "").toLowerCase() !== "cancelled"
  );
  const upcomingBookings = [...activeBookings].sort((a, b) => {
    const aTime = new Date(a.departureTime || 0).getTime();
    const bTime = new Date(b.departureTime || 0).getTime();
    return aTime - bTime;
  });
  const nextTrip = upcomingBookings[0];
  const completedTrips =
    bookingList.filter(
      (booking) =>
        String(booking.status || "").toLowerCase() === "confirmed" &&
        String(booking.rideStatus || "").toLowerCase() === "completed"
    ).length +
    rideList.filter(
      (ride) => String(ride.status || "").toLowerCase() === "completed"
    ).length;

  const stats = [
    {
      label: "My bookings",
      value: activeBookings.length,
      icon: TicketCheck,
      iconClass: "bg-[#e3efff] text-[#0754c7]",
      href: "/rides/bookings",
      testId: "dashboard-bookings",
    },
    {
      label: "Offered rides",
      value: rideList.length,
      icon: Car,
      iconClass: "bg-[#edf4ff] text-[#145bc7]",
      href: "/rides",
      testId: "dashboard-rides",
    },
    {
      label: "Completed trips",
      value: completedTrips,
      icon: Route,
      iconClass: "bg-[#fff0df] text-[#a85e25]",
      href: "/rides/completed",
      testId: "dashboard-completed",
    },
  ];

  const isLoading = bookings.isLoading || rides.isLoading;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#f1f6ff] text-[#10234b]">
      <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#073eaa] via-[#0754c7] to-[#1688f0] px-6 py-7 text-white shadow-[0_24px_70px_-38px_rgba(9,65,161,0.55)] sm:px-8 lg:px-10 lg:py-9">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-[-7rem] left-[38%] h-52 w-52 rounded-full bg-[#ff941c]/25 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-blue-100">
                <Sparkles className="h-4 w-4" />
                Your dashboard
              </div>
              <h1 className="mt-5 max-w-2xl font-display text-4xl font-black leading-tight tracking-tight sm:text-5xl">
                Welcome back, {firstName}.
              </h1>
              <p className="mt-3 max-w-xl text-sm text-white/70 sm:text-base">
                Where are you headed today? Find a shared ride or offer a seat in your own.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:min-w-[25rem]">
              <button
                type="button"
                onClick={() => navigate("/rides/search")}
                className="group flex min-h-36 flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.09] p-5 text-left transition hover:-translate-y-0.5 hover:bg-white/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Search className="h-7 w-7 text-[#ffbd66]" />
                <span>
                  <span className="flex items-center justify-between font-display text-lg font-bold">
                    Find a ride
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="mt-1 block text-xs text-white/60">Search available trips</span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => navigate("/rides/new")}
                className="group flex min-h-36 flex-col justify-between rounded-2xl border border-[#ffbd66]/50 bg-gradient-to-br from-[#ff941c] to-[#ffb02e] p-5 text-left text-white transition hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Plus className="h-7 w-7" />
                <span>
                  <span className="flex items-center justify-between font-display text-lg font-bold">
                    Offer a ride
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="mt-1 block text-xs text-white/80">Share an upcoming trip</span>
                </span>
              </button>
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-3" aria-label="Ride summary">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card
                key={stat.label}
                  className="overflow-hidden rounded-2xl border-[#dbe5f4] p-0 transition hover:-translate-y-0.5 hover:shadow-md"
                data-testid={stat.testId}
              >
                  <button
                    type="button"
                    onClick={() => navigate(stat.href)}
                    aria-label={`View ${stat.label.toLowerCase()}`}
                    className="flex min-h-[7.5rem] w-full items-center gap-4 p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                  >
                    <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${stat.iconClass}`}>
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </div>
                    <div>
                      <div className="font-display text-3xl font-black leading-none">
                        {isLoading ? "—" : stat.value}
                      </div>
                      <p className="mt-1.5 text-sm font-medium text-[#637798]">{stat.label}</p>
                    </div>
                    <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-[#7a8ca8]" />
                  </button>
              </Card>
            );
          })}
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <Card className="overflow-hidden rounded-3xl border-[#dbe5f4]">
            <div className="flex items-center justify-between border-b border-[#e9eff8] px-5 py-5 sm:px-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#145bc7]">
                  Your travel plan
                </p>
                <h2 className="mt-1 font-display text-xl font-bold">Upcoming trip</h2>
              </div>
              {activeBookings.length > 0 && (
                <Button
                  variant="ghost"
                  className="rounded-full px-3"
                  onClick={() => navigate("/rides/bookings")}
                >
                  View all
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              )}
            </div>

            {isLoading ? (
              <div className="px-6 py-12 text-sm text-[#637798]">Loading your trips…</div>
            ) : nextTrip ? (
              <div className="p-5 sm:p-6">
                <div className="rounded-2xl border border-[#dbe5f4] bg-[#f7faff] p-5">
                  <div className="flex items-start gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#e3efff] text-[#0754c7]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-lg font-bold text-[#102754] sm:text-xl">
                        {nextTrip.source || "Pickup location"}
                        <span className="mx-2 text-[#7a8ca8]">→</span>
                        {nextTrip.destination || "Destination"}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#637798]">
                        <span className="inline-flex items-center gap-2">
                          <CalendarDays className="h-4 w-4" />
                          {formatDate(nextTrip.departureTime)}
                        </span>
                        <span className="inline-flex items-center gap-2">
                          <TicketCheck className="h-4 w-4" />
                          {nextTrip.seatsBooked ?? nextTrip.seats ?? 1} seat(s)
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    className="mt-5 rounded-full"
                    onClick={() => navigate("/rides/bookings")}
                  >
                    Manage booking
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center px-6 py-10 text-center">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-[#e3efff] text-[#0754c7]">
                  <Clock3 className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold">No upcoming trips</h3>
                <p className="mt-1 max-w-sm text-sm text-[#637798]">
                  Search for a ride and it will appear here for quick access.
                </p>
                <Button
                  className="mt-5 rounded-full"
                  onClick={() => navigate("/rides/search")}
                >
                  <Search className="mr-2 h-4 w-4" />
                  Search rides
                </Button>
              </div>
            )}
          </Card>

          <Card className="rounded-3xl border-[#dbe5f4] p-5 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#145bc7]">
              Ride with confidence
            </p>
            <h2 className="mt-1 font-display text-xl font-bold">Quick tips</h2>

            <div className="mt-5 space-y-4">
              <div className="flex gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#e3efff] text-[#0754c7]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold">Confirm pickup details</p>
                  <p className="mt-1 text-xs leading-5 text-[#637798]">
                    Agree on a clear meeting point before you travel.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#fff0df] text-[#a85e25]">
                  <Leaf className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold">Share the journey</p>
                  <p className="mt-1 text-xs leading-5 text-[#637798]">
                    Travelling together helps lower cost and emissions.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}