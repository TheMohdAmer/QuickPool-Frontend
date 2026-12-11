import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import api, { formatApiError } from '../../lib/api';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { toast } from 'sonner';
import RideCard from '../../components/RideCard';
import { CalendarDays, Check, Clock3, PlusCircle, Trash2, Users } from 'lucide-react';

export default function MyRides() {
  const qc = useQueryClient();
  const [confirmingId, setConfirmingId] = useState(null);
  const rides = useQuery({
    queryKey: ['my-rides'],
    queryFn: async () => (await api.get('/rides/me')).data,
  });
  const offeredBookings = useQuery({
    queryKey: ['offered-bookings'],
    queryFn: async () => (await api.get('/bookings/offered')).data,
  });
  const pendingBookings = (offeredBookings.data || []).filter(
    (booking) => String(booking.status).toUpperCase() === 'PENDING'
  );

  const deleteRide = async (id) => {
    if (!window.confirm('Delete this ride? This will remove all bookings.')) return;
    try {
      await api.delete(`/rides/${id}`);
      toast.success('Ride deleted');
      qc.invalidateQueries({ queryKey: ['my-rides'] });
    } catch (err) {
      toast.error(formatApiError(err));
    }
  };

  const confirmBooking = async (id) => {
    setConfirmingId(id);
    try {
      await api.put(`/bookings/${id}/confirm`);
      toast.success('Booking confirmed. The passenger will be notified in the app.');
      qc.invalidateQueries({ queryKey: ['offered-bookings'] });
      qc.invalidateQueries({ queryKey: ['my-rides'] });
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setConfirmingId(null);
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight">My rides</h1>
          <p className="mt-2 text-muted-foreground">Manage the rides you've offered.</p>
        </div>
        <Link to="/rides/new">
          <Button className="rounded-full bg-primary hover:bg-primary/90 h-11 px-6" data-testid="publish-ride-cta">
            <PlusCircle className="w-4 h-4 mr-2" /> Publish new ride
          </Button>
        </Link>
      </div>

      {pendingBookings.length > 0 && (
        <section className="mt-8" aria-labelledby="booking-requests-title" data-testid="booking-requests">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                Action needed
              </p>
              <h2 id="booking-requests-title" className="mt-1 font-display text-2xl font-bold">
                Booking requests
              </h2>
            </div>
            <span className="rounded-full bg-[#fff0df] px-3 py-1 text-sm font-bold text-[#a85e25]">
              {pendingBookings.length} pending
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {pendingBookings.map((booking) => (
              <Card key={booking.id} className="rounded-2xl border-border p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-display text-lg font-bold">
                      {booking.source} <span className="text-muted-foreground">→</span> {booking.destination}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Booking from {booking.passengerName || 'a passenger'}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#fff0df] px-2.5 py-1 text-xs font-bold text-[#a85e25]">
                    <Clock3 className="h-3.5 w-3.5" />
                    Pending
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-4 w-4" />
                    {booking.departureTime
                      ? new Date(booking.departureTime).toLocaleString(undefined, {
                          weekday: 'short',
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })
                      : 'Date to be confirmed'}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-4 w-4" />
                    {booking.seatsBooked} seat(s)
                  </span>
                </div>
                <div className="mt-5 border-t border-border pt-4">
                  <Button
                    disabled={confirmingId === booking.id}
                    onClick={() => confirmBooking(booking.id)}
                    className="rounded-full"
                    data-testid={`confirm-booking-${booking.id}`}
                  >
                    <Check className="mr-2 h-4 w-4" />
                    {confirmingId === booking.id ? 'Confirming…' : 'Confirm booking'}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {offeredBookings.isError && (
        <p role="alert" className="mt-6 text-sm text-destructive">
          Booking requests could not be loaded. Please try again.
        </p>
      )}

      <div className="mt-10 grid md:grid-cols-2 gap-5" data-testid="my-rides-list">
        {rides.isLoading && <div className="text-sm text-muted-foreground">Loading…</div>}
        {!rides.isLoading && (rides.data || []).length === 0 && (
          <Card className="p-10 bg-white border border-border rounded-xl md:col-span-2 text-center">
            <div className="text-sm text-muted-foreground">You haven't published any rides yet.</div>
            <Link to="/rides/new" className="inline-block mt-4">
              <Button className="rounded-full bg-primary hover:bg-primary/90">Publish your first ride</Button>
            </Link>
          </Card>
        )}
        {(rides.data || []).map((r) => (
          <RideCard
            key={r.id}
            ride={r}
            action={
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => deleteRide(r.id)}
                  className="rounded-full text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                  data-testid={`delete-ride-${r.id}`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            }
          />
        ))}
      </div>
    </div>
  );
}
