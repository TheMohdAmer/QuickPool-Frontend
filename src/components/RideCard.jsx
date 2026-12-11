import { useId, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Calendar,
  Users,
  IndianRupee,
  Car,
  X,
  Pencil,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

function fmtDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function RideCard({ ride, action, testId }) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();
  const titleId = useId();
  const departure = ride.departureTime || ride.departure_at;
  const vehicleType = ride.vehicleType || ride.vehicle_type;
  const availableSeats = ride.availableSeats ?? ride.seats_available;
  const price = ride.pricePerPerson ?? ride.fare_per_seat;
  const offeredBy = ride.offeredByName || ride.driver_name || "Driver";
  const isOwner =
    ride.offeredById != null &&
    String(ride.offeredById) === String(user?.userId ?? user?.id);

  return (
    <>
      <Card
        className="overflow-hidden rounded-xl border border-border bg-white transition-transform duration-200 ease-out hover:-translate-y-1 hover:shadow-lg"
        data-testid={testId || `ride-card-${ride.id}`}
      >
        <button
          type="button"
          className="block w-full p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
          onClick={() => setDetailsOpen(true)}
          aria-haspopup="dialog"
          aria-label={`View ride details: ${ride.source || ride.pickup} to ${ride.destination}`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                {vehicleType}
              </div>
              <div className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                <span className="truncate">{ride.source || ride.pickup}</span>
                <span className="mx-1 text-muted-foreground">→</span>
                <span className="truncate">{ride.destination}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" /> {fmtDate(departure)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4" /> {availableSeats} seats
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Car className="h-4 w-4" /> {offeredBy}
                </span>
              </div>
              {ride.notes && (
                <p className="mt-3 whitespace-pre-wrap border-l-2 border-secondary pl-3 text-sm text-foreground/70">
                  {ride.notes}
                </p>
              )}
            </div>
            <div className="shrink-0 text-right">
              <Badge className="bg-secondary text-[10px] uppercase tracking-widest text-secondary-foreground hover:bg-secondary">
                {ride.status}
              </Badge>
              <div className="mt-3 font-display text-3xl font-black tracking-tighter tabular-nums">
                <span className="inline-flex items-center">
                  <IndianRupee className="h-5 w-5" />
                  {price}
                </span>
              </div>
              <div className="text-xs text-muted-foreground">per seat</div>
            </div>
          </div>
          <span className="mt-4 block text-xs font-semibold text-primary">
            View ride details
          </span>
        </button>
        {action && (
          <div className="flex justify-end gap-2 border-t border-border px-6 py-4">
            {action}
          </div>
        )}
      </Card>

      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent
          className="max-h-[90vh] w-[calc(100vw-2rem)] min-w-0 max-w-xl overflow-x-hidden overflow-y-auto p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <DialogHeader className="flex flex-row items-start justify-between gap-3">
            <div className="min-w-0">
              <DialogTitle id={titleId}>Ride details</DialogTitle>
              <DialogDescription className="break-words">
                Full information for this offered ride.
              </DialogDescription>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-9 w-9 shrink-0 rounded-full"
              onClick={() => setDetailsOpen(false)}
              aria-label="Close ride details"
            >
              <X className="h-4 w-4" />
            </Button>
          </DialogHeader>

          <div className="mt-5 space-y-4">
            <div className="min-w-0 rounded-2xl bg-secondary/60 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                Route
              </p>
              <p className="mt-2 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 font-display text-lg font-bold sm:text-xl">
                <MapPin className="h-5 w-5 shrink-0 text-primary" />
                <span className="min-w-0 [overflow-wrap:anywhere]">{ride.source || ride.pickup}</span>
                <span className="shrink-0 text-muted-foreground">→</span>
                <span className="min-w-0 [overflow-wrap:anywhere]">{ride.destination}</span>
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-border p-4">
                <p className="text-xs font-semibold text-muted-foreground">Departure</p>
                <p className="mt-2 flex flex-wrap items-center gap-2 break-words text-sm font-bold">
                  <Calendar className="h-4 w-4 text-primary" />
                  {fmtDate(departure) || "Not specified"}
                </p>
              </div>
              <div className="rounded-2xl border border-border p-4">
                <p className="text-xs font-semibold text-muted-foreground">Vehicle</p>
                <p className="mt-2 flex flex-wrap items-center gap-2 break-words text-sm font-bold">
                  <Car className="h-4 w-4 text-primary" />
                  {vehicleType || "Not specified"}
                </p>
              </div>
              <div className="rounded-2xl border border-border p-4">
                <p className="text-xs font-semibold text-muted-foreground">Available seats</p>
                <p className="mt-2 flex flex-wrap items-center gap-2 break-words text-sm font-bold">
                  <Users className="h-4 w-4 text-primary" />
                  {availableSeats ?? "Not specified"}
                </p>
              </div>
              <div className="rounded-2xl border border-border p-4">
                <p className="text-xs font-semibold text-muted-foreground">Fare per seat</p>
                <p className="mt-2 flex flex-wrap items-center gap-1 break-words text-sm font-bold">
                  <IndianRupee className="h-4 w-4 text-primary" />
                  {price ?? "Not specified"}
                </p>
              </div>
              <div className="rounded-2xl border border-border p-4 sm:col-span-2">
                <p className="text-xs font-semibold text-muted-foreground">Offered by</p>
                <p className="mt-2 flex flex-wrap items-center gap-2 break-words text-sm font-bold">
                  <Car className="h-4 w-4 text-primary" />
                  {offeredBy}
                </p>
              </div>
            </div>

            {ride.notes && (
              <div className="rounded-2xl border border-border p-4">
                <p className="text-xs font-semibold text-muted-foreground">
                  Message from the ride owner
                </p>
                <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 [overflow-wrap:anywhere]">
                  {ride.notes}
                </p>
              </div>
            )}
          </div>

          <DialogFooter>
            {isOwner && (
              <Button
                type="button"
                className="mr-auto rounded-full"
                onClick={() => navigate(`/rides/new?edit=${ride.id}`)}
                data-testid={`edit-ride-${ride.id}`}
              >
                <Pencil className="mr-2 h-4 w-4" />
                Edit ride
              </Button>
            )}
            <Button
              type="button"
              variant="outline"
              className="rounded-full"
              onClick={() => setDetailsOpen(false)}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
