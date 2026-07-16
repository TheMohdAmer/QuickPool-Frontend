import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Users, IndianRupee, Car } from "lucide-react";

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
  return (
    <Card
      className="p-6 bg-white border border-border rounded-xl transition-transform duration-200 ease-out hover:-translate-y-1 hover:shadow-lg"
      data-testid={testId || `ride-card-${ride.id}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-2">
            {ride.vehicle_type}
            {ride.vehicle_number ? ` · ${ride.vehicle_number}` : ""}
          </div>
          <div className="flex items-center gap-2 text-lg font-semibold font-display tracking-tight">
            <MapPin className="w-4 h-4 text-primary shrink-0" />
            <span className="truncate">{ride.pickup}</span>
            <span className="text-muted-foreground mx-1">→</span>
            <span className="truncate">{ride.destination}</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4" /> {fmtDate(ride.departure_at)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-4 h-4" /> {ride.seats_available} / {ride.seats_total} seats
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Car className="w-4 h-4" /> {ride.driver_name || "Driver"}
            </span>
          </div>
          {ride.notes && (
            <p className="mt-3 text-sm text-foreground/70 border-l-2 border-secondary pl-3">
              {ride.notes}
            </p>
          )}
        </div>
        <div className="text-right shrink-0">
          <Badge className="bg-secondary text-secondary-foreground hover:bg-secondary uppercase tracking-widest text-[10px]">
            {ride.status}
          </Badge>
          <div className="mt-3 font-display text-3xl font-black tracking-tighter tabular-nums">
            <span className="inline-flex items-center">
              <IndianRupee className="w-5 h-5" />
              {ride.fare_per_seat}
            </span>
          </div>
          <div className="text-xs text-muted-foreground">per seat</div>
        </div>
      </div>
      {action && <div className="mt-5 pt-5 border-t border-border flex justify-end gap-2">{action}</div>}
    </Card>
  );
}
