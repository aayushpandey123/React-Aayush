import React, { useState } from 'react';
import Input from './Input';
import Button from './Button';
import './AddStudentForm.css';

export default function AddStudentForm({ onAdd, onCancel }) {
  const [name, setName] = useState('');
  const [course, setCourse] = useState('');
  const [grade, setGrade] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = 'Name is required';
    if (!course.trim()) errs.course = 'Course is required';
    const g = parseInt(grade, 10);
    if (isNaN(g) || g < 0 || g > 100) errs.grade = 'Grade must be 0-100';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onAdd({ name: name.trim(), course: course.trim(), grade: parseInt(grade, 10), isPresent: true });
    setName('');
    setCourse('');
    setGrade('');
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <Input
        label="Name"
        name="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Student name"
      />
      {errors.name && <div className="error">{errors.name}</div>}
      <Input
        label="Course"
        name="course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
        placeholder="Course name"
      />
      {errors.course && <div className="error">{errors.course}</div>}
      <Input
        label="Grade"
        name="grade"
        type="number"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
        placeholder="0 - 100"
      />
      {errors.grade && <div className="error">{errors.grade}</div>}
      <div className="form-actions">
        <Button type="submit" variant="primary">Add Student</Button>
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
}
