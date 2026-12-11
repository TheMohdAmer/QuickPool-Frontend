import { useQuery, useQueryClient } from '@tanstack/react-query';
import api, { formatApiError } from '../../lib/api';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { toast } from 'sonner';
import { MapPin, Calendar, IndianRupee, XCircle, Clock3 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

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
  const { user } = useAuth();
  const userId = user?.userId ?? user?.id;
  const qc = useQueryClient();
  const { data, isLoading, isError } = useQuery({
    queryKey: ['my-bookings', userId],
    queryFn: async () => (await api.get('/bookings/me')).data,
  });

  const cancel = async (id) => {
    try {
      await api.put(`/bookings/${id}/cancel`);
      toast.success('Booking cancelled');
      qc.invalidateQueries({ queryKey: ['my-bookings'] });
      qc.invalidateQueries({ queryKey: ['dashboard-bookings'] });
    } catch (err) {
      toast.error(formatApiError(err));
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight">My bookings</h1>
      <p className="mt-2 text-muted-foreground">
        New bookings stay pending until the ride owner confirms them.
      </p>

      <div className="mt-10 space-y-4" data-testid="my-bookings-list">
        {isLoading && <div className="text-sm text-muted-foreground">Loading…</div>}
        {isError && (
          <div role="alert" className="text-sm text-destructive">
            We couldn’t load your bookings. Please try again.
          </div>
        )}
        {!isLoading && (data || []).length === 0 && (
          <div className="text-sm text-muted-foreground">You haven't booked any rides yet.</div>
        )}
        {(data || []).map((b) => (
          <Card key={b.id} className="p-6 bg-white border border-border rounded-xl" data-testid={`booking-${b.id}`}>
            {String(b.status).toUpperCase() === 'PENDING' && (
              <div className="mb-4 flex items-center gap-2 rounded-xl bg-[#fff8ed] px-3 py-2 text-sm text-[#8b5a24]">
                <Clock3 className="h-4 w-4 shrink-0" />
                Waiting for the ride owner to confirm your booking.
              </div>
            )}
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="flex items-center gap-2 font-display text-lg font-semibold">
                  <MapPin className="w-4 h-4 text-primary" />
                  {b.source || b.destination ? `${b.source} → ${b.destination}` : 'Ride removed'}
                </div>
                <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
                  {b.departureTime && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" /> {fmtDate(b.departureTime)}
                    </span>
                  )}
                  <span>Seats: {b.seatsBooked ?? b.seats}</span>
                  <span className="inline-flex items-center gap-1">
                    <IndianRupee className="w-3.5 h-3.5" /> {b.totalAmount ?? b.total_fare}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge
                  className={`uppercase tracking-widest text-[10px] ${
                    String(b.status).toUpperCase() === 'CONFIRMED'
                      ? 'bg-primary text-primary-foreground'
                      : String(b.status).toUpperCase() === 'CANCELLED'
                      ? 'bg-muted text-muted-foreground'
                      : 'bg-secondary text-secondary-foreground'
                  }`}
                >
                  {String(b.status).toLowerCase()}
                </Badge>
                {String(b.status).toUpperCase() !== 'CANCELLED' && (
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
