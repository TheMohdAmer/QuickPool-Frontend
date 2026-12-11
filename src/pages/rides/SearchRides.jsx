import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import api, { formatApiError } from '../../lib/api';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card } from '../../components/ui/card';
import { toast } from 'sonner';
import RideCard from '../../components/RideCard';
import { Search, MapPin } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '../../components/ui/dialog';

export default function SearchRides() {
  const { user } = useAuth();
  const [search, setSearch] = useState({ pickup: '', destination: '', date: '' });
  const [applied, setApplied] = useState(null);
  const [selectedRide, setSelectedRide] = useState(null);
  const [seats, setSeats] = useState(1);
  const [booking, setBooking] = useState(false);

  const q = useQuery({
    queryKey: ['rides', applied],
    queryFn: async () => {
      const params = {};
      if (applied?.pickup) params.source = applied.pickup;
      if (applied?.destination) params.destination = applied.destination;
      const { data } = await api.get('/rides/search', { params });
      return data;
    },
    enabled: applied !== null,
  });

  const submit = (e) => {
    e.preventDefault();
    setApplied({ ...search });
  };

  const bookRide = async () => {
    if (!selectedRide) return;
    setBooking(true);
    try {
      await api.post('/bookings', { rideId: selectedRide.id, seatsBooked: seats });
      toast.success('Booking request sent. The ride owner will confirm it.');
      setSelectedRide(null);
      q.refetch();
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setBooking(false);
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight">Search a ride</h1>

      <Card className="mt-8 p-6 bg-white border border-border rounded-xl">
        <form onSubmit={submit} className="grid md:grid-cols-4 gap-4 items-end" data-testid="ride-search-form">
          <div>
            <Label htmlFor="pickup">Pickup</Label>
            <div className="relative mt-1.5">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="pickup"
                className="pl-9"
                placeholder="e.g. MG Road"
                value={search.pickup}
                onChange={(e) => setSearch({ ...search, pickup: e.target.value })}
                data-testid="search-pickup-input"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="destination">Destination</Label>
            <div className="relative mt-1.5">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="destination"
                className="pl-9"
                placeholder="e.g. Whitefield"
                value={search.destination}
                onChange={(e) => setSearch({ ...search, destination: e.target.value })}
                data-testid="search-destination-input"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              className="mt-1.5"
              value={search.date}
              onChange={(e) => setSearch({ ...search, date: e.target.value })}
              data-testid="search-date-input"
            />
          </div>
          <Button
            type="submit"
            className="rounded-full bg-primary hover:bg-primary/90 h-11"
            data-testid="search-submit-btn"
          >
            <Search className="w-4 h-4 mr-2" /> Search
          </Button>
        </form>
      </Card>

      <div className="mt-10">
        {applied === null && (
          <div className="text-center py-16 text-muted-foreground text-sm">
            Enter a pickup, destination or date and hit Search to see available rides.
          </div>
        )}
        {applied !== null && q.isLoading && (
          <div className="text-center py-16 text-muted-foreground text-sm">Searching…</div>
        )}
        {applied !== null && !q.isLoading && (q.data || []).length === 0 && (
          <div className="text-center py-16 text-muted-foreground text-sm" data-testid="no-rides-message">
            No rides matched your search.
          </div>
        )}
        {applied !== null && (q.data || []).length > 0 && (
          <div className="grid md:grid-cols-2 gap-5" data-testid="rides-list">
            {q.data.map((r) => (
              <RideCard
                key={r.id}
                ride={r}
                testId={`ride-item-${r.id}`}
                action={
                  String(r.offeredById) === String(user?.userId ?? user?.id) ? (
                    <span className="text-sm font-semibold text-muted-foreground">
                      Your ride — you cannot book your own offer
                    </span>
                  ) : (
                  <Button
                    disabled={(r.availableSeats ?? r.seats_available ?? 0) < 1}
                    onClick={() => {
                      setSeats(1);
                      setSelectedRide(r);
                    }}
                    className="rounded-full bg-accent hover:bg-accent/90"
                    data-testid={`book-btn-${r.id}`}
                  >
                    {(r.availableSeats ?? r.seats_available ?? 0) < 1 ? 'Full' : 'Book seat'}
                  </Button>
                  )
                }
              />
            ))}
          </div>
        )}
      </div>

      <Dialog open={!!selectedRide} onOpenChange={(o) => !o && setSelectedRide(null)}>
        <DialogContent className="bg-white border border-border">
          <DialogHeader>
            <DialogTitle>Book this ride</DialogTitle>
            <DialogDescription>
              {selectedRide && `${selectedRide.source || selectedRide.pickup} → ${selectedRide.destination}`}
            </DialogDescription>
          </DialogHeader>
          {selectedRide && (
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Fare per seat</span>
                <span className="font-semibold">₹{selectedRide.pricePerPerson ?? selectedRide.fare_per_seat}</span>
              </div>
              <div>
                <Label htmlFor="seats">Number of seats</Label>
                <Input
                  id="seats"
                  type="number"
                  min={1}
                  max={selectedRide.availableSeats ?? selectedRide.seats_available}
                  value={seats}
                  onChange={(e) => setSeats(Math.max(1, Math.min(selectedRide.availableSeats ?? selectedRide.seats_available, Number(e.target.value) || 1)))}
                  className="mt-1.5"
                  data-testid="booking-seats-input"
                />
              </div>
              <div className="flex justify-between font-display text-lg font-bold">
                <span>Total</span>
                <span>₹{seats * (selectedRide.pricePerPerson ?? selectedRide.fare_per_seat)}</span>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedRide(null)} data-testid="booking-cancel-btn">
              Cancel
            </Button>
            <Button
              onClick={bookRide}
              disabled={booking}
              className="rounded-full bg-primary hover:bg-primary/90"
              data-testid="booking-confirm-btn"
            >
              {booking ? 'Booking…' : 'Confirm booking'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
