import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api, { formatApiError } from '../../lib/api';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import {
  Select,
  SelectItem,
} from '../../components/ui/select';
import { toast } from 'sonner';

export default function PublishRide() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editRideId = searchParams.get('edit');
  const isEditing = Boolean(editRideId);
  const [saving, setSaving] = useState(false);
  const [formOverrides, setFormOverrides] = useState({});
  const createDefaults = {
    pickup: '',
    destination: '',
    departure_at: '',
    vehicle_type: 'CAR',
    vehicle_number: '',
    seats_total: 3,
    fare_per_seat: 100,
    notes: '',
  };
  const rideQuery = useQuery({
    queryKey: ['ride-to-edit', editRideId],
    queryFn: async () => (await api.get(`/rides/${editRideId}`)).data,
    enabled: isEditing,
  });
  const ride = rideQuery.data;
  const form = {
    pickup: ride?.source ?? createDefaults.pickup,
    destination: ride?.destination ?? createDefaults.destination,
    departure_at: ride?.departureTime?.slice(0, 16) ?? createDefaults.departure_at,
    vehicle_type: ride?.vehicleType ?? createDefaults.vehicle_type,
    vehicle_number: createDefaults.vehicle_number,
    seats_total: ride?.availableSeats ?? createDefaults.seats_total,
    fare_per_seat: ride?.pricePerPerson ?? createDefaults.fare_per_seat,
    notes: ride?.notes ?? createDefaults.notes,
    ...formOverrides,
  };

  const update = (k) => (e) => {
    const v = e?.target ? e.target.value : e;
    setFormOverrides((f) => ({ ...f, [k]: v }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        source: form.pickup.trim(),
        destination: form.destination.trim(),
        notes: form.notes.trim() || null,
        departureTime: form.departure_at,
        availableSeats: Number(form.seats_total),
        pricePerPerson: Number(form.fare_per_seat),
        vehicleType: form.vehicle_type,
      };
      if (isEditing) {
        await api.put(`/rides/${editRideId}`, payload);
        toast.success('Ride updated!');
      } else {
        await api.post('/rides', payload);
        toast.success('Ride published!');
      }
      navigate('/rides');
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
        {isEditing ? 'Edit ride' : 'Offer a ride'}
      </h1>

      {rideQuery.isLoading && (
        <p className="mt-8 text-sm text-muted-foreground">Loading ride details…</p>
      )}
      {rideQuery.isError && (
        <p role="alert" className="mt-8 text-sm text-destructive">
          We couldn’t load this ride for editing. You may not own this ride, or it may no longer exist.
        </p>
      )}

      {(!isEditing || ride) && (
      <Card className="mt-8 p-8 bg-white border border-border rounded-xl">
        <form onSubmit={submit} className="space-y-5" data-testid="publish-ride-form">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <Label htmlFor="pickup">Pickup location</Label>
              <Input id="pickup" required value={form.pickup} onChange={update('pickup')} className="mt-1.5" data-testid="publish-pickup-input" />
            </div>
            <div>
              <Label htmlFor="destination">Destination</Label>
              <Input id="destination" required value={form.destination} onChange={update('destination')} className="mt-1.5" data-testid="publish-destination-input" />
            </div>
          </div>
          <div>
            <Label htmlFor="departure_at">Departure date & time</Label>
            <Input
              id="departure_at"
              type="datetime-local"
              required
              value={form.departure_at}
              onChange={update('departure_at')}
              className="mt-1.5"
              data-testid="publish-departure-input"
            />
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            <div>
              <Label htmlFor="vehicle_type">Vehicle type</Label>
              <Select
                id="vehicle_type"
                value={form.vehicle_type}
                onValueChange={update('vehicle_type')}
                className="mt-1.5"
                data-testid="publish-vehicle-type"
              >
                <SelectItem value="CAR">Car</SelectItem>
                <SelectItem value="SUV">SUV</SelectItem>
                <SelectItem value="BIKE">Bike</SelectItem>
              </Select>
            </div>
            <div>
              <Label htmlFor="vehicle_number">Vehicle number</Label>
              <Input id="vehicle_number" value={form.vehicle_number} onChange={update('vehicle_number')} className="mt-1.5" placeholder="e.g. KA-01-AB-1234" data-testid="publish-vehicle-number" />
            </div>
            <div>
              <Label htmlFor="seats_total">Available seats</Label>
              <Input id="seats_total" type="number" min={1} max={8} required value={form.seats_total} onChange={update('seats_total')} className="mt-1.5" data-testid="publish-seats-input" />
            </div>
          </div>
          <div>
            <Label htmlFor="fare_per_seat">Fare per seat (₹)</Label>
            <Input id="fare_per_seat" type="number" min={0} required value={form.fare_per_seat} onChange={update('fare_per_seat')} className="mt-1.5" data-testid="publish-fare-input" />
          </div>
          <div>
            <Label htmlFor="notes">Notes (optional)</Label>
            <Textarea id="notes" value={form.notes} onChange={update('notes')} className="mt-1.5" placeholder="Anything passengers should know…" data-testid="publish-notes-input" />
          </div>
          <div className="flex gap-3 justify-end pt-3 border-t border-border">
            <Button type="button" variant="outline" onClick={() => navigate('/rides')}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={saving}
              className="rounded-full bg-primary hover:bg-primary/90"
              data-testid="publish-submit-btn"
            >
              {saving
                ? isEditing
                  ? 'Saving…'
                  : 'Publishing…'
                : isEditing
                  ? 'Save changes'
                  : 'Publish ride'}
            </Button>
          </div>
        </form>
      </Card>
      )}
    </div>
  );
}
