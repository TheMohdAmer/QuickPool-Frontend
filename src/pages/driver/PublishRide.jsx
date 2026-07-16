import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api, { formatApiError } from '../../lib/api';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '../../components/ui/select';
import { toast } from 'sonner';

export default function PublishRide() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    pickup: '',
    destination: '',
    departure_at: '',
    vehicle_type: 'sedan',
    vehicle_number: '',
    seats_total: 3,
    fare_per_seat: 100,
    notes: '',
  });

  const { data: limits } = useQuery({
    queryKey: ['fare-limits'],
    queryFn: async () => (await api.get('/fare-limits')).data,
  });

  const currentLimit = (limits || []).find((l) => l.vehicle_type === form.vehicle_type);

  const update = (k) => (e) => {
    const v = e?.target ? e.target.value : e;
    setForm((f) => ({ ...f, [k]: v }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        seats_total: Number(form.seats_total),
        fare_per_seat: Number(form.fare_per_seat),
      };
      await api.post('/rides', payload);
      toast.success('Ride published!');
      navigate('/driver');
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Driver</div>
      <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight">Publish a ride</h1>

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
              <Label>Vehicle type</Label>
              <Select value={form.vehicle_type} onValueChange={update('vehicle_type')}>
                <SelectTrigger className="mt-1.5" data-testid="publish-vehicle-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  <SelectItem value="sedan">Sedan</SelectItem>
                  <SelectItem value="suv">SUV</SelectItem>
                  <SelectItem value="hatchback">Hatchback</SelectItem>
                  <SelectItem value="bike">Bike</SelectItem>
                </SelectContent>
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
            {currentLimit && (
              <div className="mt-1 text-xs text-muted-foreground">
                Allowed range for {form.vehicle_type}: ₹{currentLimit.min_fare} – ₹{currentLimit.max_fare}
              </div>
            )}
          </div>
          <div>
            <Label htmlFor="notes">Notes (optional)</Label>
            <Textarea id="notes" value={form.notes} onChange={update('notes')} className="mt-1.5" placeholder="Anything passengers should know…" data-testid="publish-notes-input" />
          </div>
          <div className="flex gap-3 justify-end pt-3 border-t border-border">
            <Button type="button" variant="outline" onClick={() => navigate('/driver')}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={saving}
              className="rounded-full bg-primary hover:bg-primary/90"
              data-testid="publish-submit-btn"
            >
              {saving ? 'Publishing…' : 'Publish ride'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
