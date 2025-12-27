'use client';

import React from 'react';
import { USERS } from '@/lib/mockData';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';

export default function AdminUsersPage() {
  return (
    <div>
       <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
      </div>
      
      <Card>
         <CardContent className="p-0">
            <Table>
               <TableHeader>
                  <TableRow>
                     <TableHead>User</TableHead>
                     <TableHead>Email</TableHead>
                     <TableHead>Role</TableHead>
                     <TableHead>Status</TableHead>
                  </TableRow>
               </TableHeader>
               <TableBody>
                  {USERS.map(user => (
                     <TableRow key={user.id}>
                        <TableCell className="font-medium flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-500">
                              {user.name.charAt(0)}
                           </div>
                           {user.name}
                        </TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell className="capitalize">
                           <Badge variant="outline">{user.role}</Badge>
                        </TableCell>
                        <TableCell><Badge variant="success">Active</Badge></TableCell>
                     </TableRow>
                  ))}
               </TableBody>
            </Table>
         </CardContent>
      </Card>
    </div>
  );
}
