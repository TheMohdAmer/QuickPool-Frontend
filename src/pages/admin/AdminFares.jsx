import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import api, { formatApiError } from '../../lib/api';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '../../components/ui/select';
import { toast } from 'sonner';

export default function AdminFares() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['fare-limits'],
    queryFn: async () => (await api.get('/fare-limits')).data,
  });

  const [form, setForm] = useState({ vehicle_type: 'sedan', min_fare: 20, max_fare: 500 });
  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/admin/fare-limits', {
        vehicle_type: form.vehicle_type,
        min_fare: Number(form.min_fare),
        max_fare: Number(form.max_fare),
      });
      toast.success('Fare limits saved');
      qc.invalidateQueries({ queryKey: ['fare-limits'] });
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setSaving(false);
    }
  };

  const remove = async (vt) => {
    if (!window.confirm(`Remove fare limit for ${vt}?`)) return;
    try {
      await api.delete(`/admin/fare-limits/${vt}`);
      toast.success('Fare limit removed');
      qc.invalidateQueries({ queryKey: ['fare-limits'] });
    } catch (err) {
      toast.error(formatApiError(err));
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Admin</div>
      <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight">Fare limits</h1>
      <p className="mt-2 text-muted-foreground">
        Set the acceptable fare range per vehicle type. Drivers can't publish rides outside these limits.
      </p>

      <div className="mt-8 grid lg:grid-cols-3 gap-6">
        <Card className="p-6 bg-white border border-border rounded-xl lg:col-span-1">
          <h2 className="font-display text-xl font-bold tracking-tight">Add / update</h2>
          <form onSubmit={submit} className="mt-4 space-y-4" data-testid="fare-form">
            <div>
              <Label>Vehicle type</Label>
              <Select
                value={form.vehicle_type}
                onValueChange={(v) => setForm((f) => ({ ...f, vehicle_type: v }))}
              >
                <SelectTrigger className="mt-1.5" data-testid="fare-vehicle-select">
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
              <Label htmlFor="min">Min fare (?)</Label>
              <Input id="min" type="number" min={0} required value={form.min_fare} onChange={(e) => setForm({ ...form, min_fare: e.target.value })} className="mt-1.5" data-testid="fare-min-input" />
            </div>
            <div>
              <Label htmlFor="max">Max fare (?)</Label>
              <Input id="max" type="number" min={0} required value={form.max_fare} onChange={(e) => setForm({ ...form, max_fare: e.target.value })} className="mt-1.5" data-testid="fare-max-input" />
            </div>
            <Button
              type="submit"
              disabled={saving}
              className="w-full rounded-full bg-primary hover:bg-primary/90"
              data-testid="fare-save-btn"
            >
              {saving ? 'Saving…' : 'Save fare limit'}
            </Button>
          </form>
        </Card>

        <Card className="p-6 bg-white border border-border rounded-xl lg:col-span-2">
          <h2 className="font-display text-xl font-bold tracking-tight">Current limits</h2>
          <div className="mt-4 space-y-3" data-testid="fare-list">
            {isLoading && <div className="text-sm text-muted-foreground">Loading…</div>}
            {(data || []).map((l) => (
              <div
                key={l.vehicle_type}
                className="flex items-center justify-between border border-border rounded-lg p-4 bg-background"
                data-testid={`fare-item-${l.vehicle_type}`}
              >
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Vehicle</div>
                  <div className="font-display text-lg font-bold capitalize">{l.vehicle_type}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Range</div>
                  <div className="font-display text-lg font-bold tabular-nums">
                    ₹{l.min_fare} – ₹{l.max_fare}
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="rounded-full text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                  onClick={() => remove(l.vehicle_type)}
                  data-testid={`fare-delete-${l.vehicle_type}`}
                >
                  Remove
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
