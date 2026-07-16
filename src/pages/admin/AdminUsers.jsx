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

export default function AdminUsers() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['admin-users'],
    queryFn: async () => (await api.get('/admin/users')).data,
  });

  const remove = async (id) => {
    if (!window.confirm('Delete this user and all their data?')) return;
    try {
      await api.delete(`/admin/users/${id}`);
      toast.success('User deleted');
      qc.invalidateQueries({ queryKey: ['admin-users'] });
    } catch (err) {
      toast.error(formatApiError(err));
    }
  };

  const roleColor = (r) =>
    r === 'admin'
      ? 'bg-accent text-accent-foreground'
      : r === 'driver'
      ? 'bg-primary text-primary-foreground'
      : 'bg-secondary text-secondary-foreground';

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Admin</div>
      <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight">Users</h1>
      <p className="mt-2 text-muted-foreground">Manage all registered accounts on the platform.</p>

      <Card className="mt-8 bg-white border border-border rounded-xl overflow-hidden">
        <Table data-testid="admin-users-table">
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading && (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                  Loading…
                </TableCell>
              </TableRow>
            )}
            {(data || []).map((u) => (
              <TableRow key={u.id} data-testid={`user-row-${u.id}`}>
                <TableCell className="font-semibold">{u.name}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>
                  <Badge className={`uppercase tracking-widest text-[10px] ${roleColor(u.role)}`}>
                    {u.role}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">{u.phone || '—'}</TableCell>
                <TableCell className="text-right">
                  {u.role !== 'admin' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => remove(u.id)}
                      className="rounded-full text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                      data-testid={`delete-user-${u.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
