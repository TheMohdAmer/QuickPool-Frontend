import React from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import api, { formatApiError } from '../../lib/api';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { toast } from 'sonner';
import { MapPin, Calendar, IndianRupee, XCircle } from 'lucide-react';

function fmtDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function MyBookings() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['my-bookings'],
    queryFn: async () => (await api.get('/bookings/mine')).data,
  });

  const cancel = async (id) => {
    try {
      await api.delete(`/bookings/${id}`);
      toast.success('Booking cancelled');
      qc.invalidateQueries({ queryKey: ['my-bookings'] });
    } catch (err) {
      toast.error(formatApiError(err));
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Passenger</div>
      <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight">My bookings</h1>

      <div className="mt-10 space-y-4" data-testid="my-bookings-list">
        {isLoading && <div className="text-sm text-muted-foreground">Loading…</div>}
        {!isLoading && (data || []).length === 0 && (
          <div className="text-sm text-muted-foreground">You haven't booked any rides yet.</div>
        )}
        {(data || []).map((b) => (
          <Card key={b.id} className="p-6 bg-white border border-border rounded-xl" data-testid={`booking-${b.id}`}>
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="flex items-center gap-2 font-display text-lg font-semibold">
                  <MapPin className="w-4 h-4 text-primary" />
                  {b.ride ? `${b.ride.pickup} → ${b.ride.destination}` : 'Ride removed'}
                </div>
                <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
                  {b.ride && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" /> {fmtDate(b.ride.departure_at)}
                    </span>
                  )}
                  <span>Seats: {b.seats}</span>
                  <span className="inline-flex items-center gap-1">
                    <IndianRupee className="w-3.5 h-3.5" /> {b.total_fare}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge
                  className={`uppercase tracking-widest text-[10px] ${
                    b.status === 'confirmed'
                      ? 'bg-primary text-primary-foreground'
                      : b.status === 'cancelled'
                      ? 'bg-muted text-muted-foreground'
                      : 'bg-secondary text-secondary-foreground'
                  }`}
                >
                  {b.status}
                </Badge>
                {b.status !== 'cancelled' && (
                  <Button
                    variant="outline"
                    className="rounded-full"
                    onClick={() => cancel(b.id)}
                    data-testid={`cancel-booking-${b.id}`}
                  >
                    <XCircle className="w-4 h-4 mr-1" /> Cancel
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
