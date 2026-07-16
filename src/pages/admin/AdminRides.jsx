import React from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import api, { formatApiError } from '../../lib/api';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '../../components/ui/table';
import { toast } from 'sonner';
import { Trash2 } from 'lucide-react';

function fmt(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleString();
}

export default function AdminRides() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['admin-rides'],
    queryFn: async () => (await api.get('/admin/rides')).data,
  });

  const remove = async (id) => {
    if (!window.confirm('Delete this ride and all bookings?')) return;
    try {
      await api.delete(`/rides/${id}`);
      toast.success('Ride deleted');
      qc.invalidateQueries({ queryKey: ['admin-rides'] });
    } catch (err) {
      toast.error(formatApiError(err));
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Admin</div>
      <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight">Rides</h1>
      <p className="mt-2 text-muted-foreground">All rides published across the platform.</p>

      <Card className="mt-8 bg-white border border-border rounded-xl overflow-hidden">
        <Table data-testid="admin-rides-table">
          <TableHeader>
            <TableRow>
              <TableHead>Route</TableHead>
              <TableHead>Driver</TableHead>
              <TableHead>Departure</TableHead>
              <TableHead>Vehicle</TableHead>
              <TableHead className="text-right">Seats</TableHead>
              <TableHead className="text-right">Fare</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading && (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">Loading…</TableCell>
              </TableRow>
            )}
            {(data || []).map((r) => (
              <TableRow key={r.id} data-testid={`admin-ride-${r.id}`}>
                <TableCell className="font-semibold">{r.pickup} → {r.destination}</TableCell>
                <TableCell>{r.driver_name || '—'}</TableCell>
                <TableCell className="text-muted-foreground">{fmt(r.departure_at)}</TableCell>
                <TableCell>
                  <Badge className="bg-secondary text-secondary-foreground uppercase tracking-widest text-[10px]">
                    {r.vehicle_type}
                  </Badge>
                </TableCell>
                <TableCell className="text-right tabular-nums">{r.seats_available}/{r.seats_total}</TableCell>
                <TableCell className="text-right tabular-nums">₹{r.fare_per_seat}</TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => remove(r.id)}
                    className="rounded-full text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                    data-testid={`admin-delete-ride-${r.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

