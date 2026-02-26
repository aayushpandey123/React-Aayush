import React from 'react';
import Button from './Button';
import Badge from './Badge';
import './StudentCard.css';

// card view for a student
export default function StudentCard({ student, onToggle, onRemove }) {
  const { name, course, grade, isPresent } = student;
  return (
    <div className="student-card">
      <div className="card-header">
        <h3>{name}</h3>
        {grade >= 90 && <Badge variant="top">Top</Badge>}
      </div>
      <p className="course">{course}</p>
      <p className="grade">Grade: {grade}</p>
      <div className="card-footer">
        <Badge
          variant="status"
          className={isPresent ? 'present' : 'absent'}
        >
          {isPresent ? 'Present' : 'Absent'}
        </Badge>
        <div className="actions">
          <Button
            variant={isPresent ? 'secondary' : 'primary'}
            onClick={() => onToggle(student.id)}
            className="toggle-btn"
          >
            {isPresent ? 'Mark Absent' : 'Mark Present'}
          </Button>
          <Button variant="danger" onClick={() => onRemove(student.id)}>
            Remove
          </Button>
        </div>
      </div>
    </div>
  );
}
