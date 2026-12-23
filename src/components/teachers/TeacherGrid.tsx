'use client';

import React, { useState } from 'react';
import { TeacherRecord } from '@/types';
import TeacherCard from './TeacherCard';
import TeacherProfileModal from './TeacherProfileModal';

interface TeacherGridProps {
  teachers: TeacherRecord[];
  onEnroll?: (course: string) => void;
}

export default function TeacherGrid({ teachers, onEnroll }: TeacherGridProps) {
  const [selectedTeacher, setSelectedTeacher] = useState<TeacherRecord | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {teachers.map((teacher) => (
          <TeacherCard
            key={teacher.id}
            teacher={teacher}
            onSelect={(t) => setSelectedTeacher(t)}
          />
        ))}
      </div>

      <TeacherProfileModal
        teacher={selectedTeacher}
        isOpen={!!selectedTeacher}
        onClose={() => setSelectedTeacher(null)}
        onEnroll={onEnroll}
      />
    </>
  );
}
