import React from 'react';
import type { Metadata } from 'next';
import TeacherAttendancePortal from '@/components/attendance/TeacherAttendancePortal';

export const metadata: Metadata = {
  title: 'Teacher Attendance Portal | SPNW Educational Palace',
  description:
    'Mobile-first faculty attendance check-in, check-out, correction request, and leave portal for SPNW Educational Palace.',
  robots: { index: false, follow: false },
};

export default function TeacherAttendancePage() {
  return <TeacherAttendancePortal />;
}
