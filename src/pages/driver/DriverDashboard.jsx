import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import api, { formatApiError } from '../../lib/api';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { toast } from 'sonner';
import RideCard from '../../components/RideCard';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '../../components/ui/dialog';
import { PlusCircle, Trash2, Users } from 'lucide-react';

export default function DriverDashboard() {
  const qc = useQueryClient();
  const [selectedRide, setSelectedRide] = useState(null);

  const rides = useQuery({
    queryKey: ['my-rides'],
    queryFn: async () => (await api.get('/rides/mine')).data,
  });

  const bookings = useQuery({
    queryKey: ['ride-bookings', selectedRide?.id],
    queryFn: async () => (await api.get(`/rides/${selectedRide.id}/bookings`)).data,
    enabled: !!selectedRide,
  });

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

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Driver</div>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight">My rides</h1>
          <p className="mt-2 text-muted-foreground">Manage the rides you've published.</p>
        </div>
        <Link to="/driver/new">
          <Button className="rounded-full bg-primary hover:bg-primary/90 h-11 px-6" data-testid="publish-ride-cta">
            <PlusCircle className="w-4 h-4 mr-2" /> Publish new ride
          </Button>
        </Link>
      </div>

      <div className="mt-10 grid md:grid-cols-2 gap-5" data-testid="driver-rides-list">
        {rides.isLoading && <div className="text-sm text-muted-foreground">Loading…</div>}
        {!rides.isLoading && (rides.data || []).length === 0 && (
          <Card className="p-10 bg-white border border-border rounded-xl md:col-span-2 text-center">
            <div className="text-sm text-muted-foreground">You haven't published any rides yet.</div>
            <Link to="/driver/new" className="inline-block mt-4">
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
                  onClick={() => setSelectedRide(r)}
                  className="rounded-full"
                  data-testid={`view-bookings-${r.id}`}
                >
                  <Users className="w-4 h-4 mr-1" /> Bookings ({r.seats_total - r.seats_available})
                </Button>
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

      <Dialog open={!!selectedRide} onOpenChange={(o) => !o && setSelectedRide(null)}>
        <DialogContent className="bg-white border border-border max-w-2xl">
          <DialogHeader>
            <DialogTitle>Bookings for this ride</DialogTitle>
            <DialogDescription>
              {selectedRide && `${selectedRide.pickup} → ${selectedRide.destination}`}
            </DialogDescription>
          </DialogHeader>
          <div className="max-h-[60vh] overflow-y-auto space-y-3">
            {bookings.isLoading && <div className="text-sm text-muted-foreground">Loading…</div>}
            {!bookings.isLoading && (bookings.data || []).length === 0 && (
              <div className="text-sm text-muted-foreground">No bookings yet.</div>
            )}
            {(bookings.data || []).map((b) => (
              <Card key={b.id} className="p-4 bg-background border border-border">
                <div className="flex justify-between gap-4 flex-wrap">
                  <div>
                    <div className="font-semibold">{b.passenger_name}</div>
                    <div className="text-sm text-muted-foreground">{b.passenger_email}</div>
                    {b.passenger_phone && (
                      <div className="text-sm text-muted-foreground">📞 {b.passenger_phone}</div>
                    )}
                  </div>
                  <div className="text-right text-sm">
                    <div className="font-semibold">{b.seats} seat(s) · ₹{b.total_fare}</div>
                    <div className="uppercase tracking-widest text-[10px] text-primary">{b.status}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
