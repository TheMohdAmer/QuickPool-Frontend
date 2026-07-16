import React from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '../../components/ui/table';

function fmt(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleString();
}

export default function AdminBookings() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin-bookings'],
    queryFn: async () => (await api.get('/admin/bookings')).data,
  });

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Admin</div>
      <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight">Bookings</h1>
      <p className="mt-2 text-muted-foreground">Every passenger booking on the platform.</p>

      <Card className="mt-8 bg-white border border-border rounded-xl overflow-hidden">
        <Table data-testid="admin-bookings-table">
          <TableHeader>
            <TableRow>
              <TableHead>Passenger</TableHead>
              <TableHead>Route</TableHead>
              <TableHead>Departure</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Seats</TableHead>
              <TableHead className="text-right">Fare</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading && (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">Loading�</TableCell>
              </TableRow>
            )}
            {(data || []).map((b) => (
              <TableRow key={b.id} data-testid={`admin-booking-${b.id}`}>
                <TableCell>
                  <div className="font-semibold">{b.passenger_name}</div>
                  <div className="text-xs text-muted-foreground">{b.passenger_email}</div>
                </TableCell>
                <TableCell>{b.route || '�'}</TableCell>
                <TableCell className="text-muted-foreground">{fmt(b.departure_at)}</TableCell>
                <TableCell>
                  <Badge className="uppercase tracking-widest text-[10px] bg-secondary text-secondary-foreground">
                    {b.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right tabular-nums">{b.seats}</TableCell>
                <TableCell className="text-right tabular-nums">?{b.total_fare}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
