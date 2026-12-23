import React from 'react';
import type { Metadata } from 'next';
import AdminDashboardMain from '@/components/admin/AdminDashboardMain';

export const metadata: Metadata = {
  title: 'Admin Dashboard | SPNW Educational Palace',
  robots: { index: false, follow: false },
};

export default function AdminDashboardPage() {
  return <AdminDashboardMain />;
}
