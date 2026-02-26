import React from 'react';
import StudentCard from './StudentCard';
import StudentRow from './StudentRow';
import './StudentList.css';

export default function StudentList({ students, view, onToggle, onRemove }) {
  if (students.length === 0) {
    return <p className="empty-message">No students to display.</p>;
  }

  return (
    <div className={`student-list ${view}`}>  {/* view = "cards" or "rows" */}
      {students.map((s) =>
        view === 'cards' ? (
          <StudentCard key={s.id} student={s} onToggle={onToggle} onRemove={onRemove} />
        ) : (
          <StudentRow key={s.id} student={s} onToggle={onToggle} onRemove={onRemove} />
        )
      )}
    </div>
  );
}
