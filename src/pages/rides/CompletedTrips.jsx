import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { CalendarDays, Car, MapPin, TicketCheck, Users } from "lucide-react";
import api from "../../lib/api";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";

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

export default function CompletedTrips() {
  const rides = useQuery({
    queryKey: ["my-rides"],
    queryFn: async () => (await api.get("/rides/me")).data,
  });

  const bookings = useQuery({
    queryKey: ["my-bookings"],
    queryFn: async () => (await api.get("/bookings/me")).data,
  });

  const completedRides = (rides.data || []).filter(
    (ride) => String(ride.status || "").toLowerCase() === "completed"
  );
  const completedBookings = (bookings.data || []).filter(
    (booking) =>
      String(booking.status || "").toLowerCase() === "confirmed" &&
      String(booking.rideStatus || "").toLowerCase() === "completed"
  );
  const isLoading = rides.isLoading || bookings.isLoading;
  const isError = rides.isError || bookings.isError;
  const hasCompletedTrips = completedRides.length > 0 || completedBookings.length > 0;

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
          Your travel history
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight">
          Completed trips
        </h1>
        <p className="mt-2 text-muted-foreground">
          Trips you’ve completed as a ride owner or passenger.
        </p>
      </div>

      {isLoading && (
        <p className="mt-8 text-sm text-muted-foreground">Loading your completed trips…</p>
      )}

      {isError && (
        <p role="alert" className="mt-8 text-sm text-destructive">
          We couldn’t load your completed trips. Please try again.
        </p>
      )}

      {!isLoading && !isError && !hasCompletedTrips && (
        <Card className="mt-8 rounded-2xl border-border p-8 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#fff0df] text-[#a85e25]">
            <Car className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold">No completed trips yet</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Once a ride is marked completed, it will appear here.
          </p>
          <Link to="/quickpoolride" className="mt-5 inline-block">
            <Button className="rounded-full">Back to dashboard</Button>
          </Link>
        </Card>
      )}

      {!isLoading && !isError && hasCompletedTrips && (
        <div className="mt-8 space-y-4">
          {completedRides.map((ride) => (
            <Card key={`offered-${ride.id}`} className="rounded-2xl border-border p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-lg font-bold">
                      {ride.source} <span className="text-muted-foreground">→</span> {ride.destination}
                    </h2>
                    <Badge className="bg-secondary text-secondary-foreground">Offered ride</Badge>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-4 w-4" />
                      {formatDate(ride.departureTime)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-4 w-4" />
                      {ride.availableSeats} remaining seat(s)
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Car className="h-4 w-4" />
                      {ride.vehicleType}
                    </span>
                  </div>
                  {ride.notes && (
                    <p className="mt-3 whitespace-pre-wrap border-l-2 border-secondary pl-3 text-sm text-foreground/70">
                      {ride.notes}
                    </p>
                  )}
                </div>
                <Badge className="bg-primary text-primary-foreground">Completed</Badge>
              </div>
            </Card>
          ))}

          {completedBookings.map((booking) => (
            <Card key={`booking-${booking.id}`} className="rounded-2xl border-border p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-lg font-bold">
                      {booking.source} <span className="text-muted-foreground">→</span> {booking.destination}
                    </h2>
                    <Badge className="bg-secondary text-secondary-foreground">Booked ride</Badge>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-4 w-4" />
                      {formatDate(booking.departureTime)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <TicketCheck className="h-4 w-4" />
                      {booking.seatsBooked} seat(s)
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4" />
                      Ride #{booking.rideId}
                    </span>
                  </div>
                </div>
                <Badge className="bg-primary text-primary-foreground">Completed</Badge>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
