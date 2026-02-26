import React from 'react';
import Button from './Button';
import Badge from './Badge';
import './StudentRow.css';

export default function StudentRow({ student, onToggle, onRemove }) {
  const { name, course, grade, isPresent } = student;
  return (
    <div className="student-row">
      <div className="row-name">
        {name}
        {grade >= 90 && <Badge variant="top">Top</Badge>}
      </div>
      <div className="row-course">{course}</div>
      <div className="row-grade">{grade}</div>
      <div className="row-status">
        <Badge variant="status" className={isPresent ? 'present' : 'absent'}>
          {isPresent ? 'Present' : 'Absent'}
        </Badge>
      </div>
      <div className="row-actions">
        <Button
          variant={isPresent ? 'secondary' : 'primary'}
          onClick={() => onToggle(student.id)}
        >
          {isPresent ? 'Mark Absent' : 'Mark Present'}
        </Button>
        <Button variant="danger" onClick={() => onRemove(student.id)}>
          Remove
        </Button>
      </div>
    </div>
  );
}
