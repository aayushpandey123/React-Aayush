import React from 'react';
import Input from './Input';
import Button from './Button';
import './Toolbar.css';

export default function Toolbar({
  searchText,
  onSearchChange,
  filterCourse,
  onFilterCourseChange,
  filterStatus,
  onFilterStatusChange,
  sortOption,
  onSortChange,
  view,
  onViewToggle,
  onAddToggle,
  showAddForm,
  theme,
  onThemeToggle
}) {
  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <Input
          name="search"
          value={searchText}
          onChange={onSearchChange}
          placeholder="Search by name"
        />
        <select
          value={filterCourse}
          onChange={onFilterCourseChange}
        >
          <option value="">All courses</option>
          <option value="Math">Math</option>
          <option value="Science">Science</option>
          <option value="History">History</option>
          <option value="English">English</option>
          <option value="Art">Art</option>
          {/* Additional options could be dynamic if courses came from data */}
        </select>
        <select
          value={filterStatus}
          onChange={onFilterStatusChange}
        >
          <option value="">All status</option>
          <option value="present">Present</option>
          <option value="absent">Absent</option>
        </select>
        <select
          value={sortOption}
          onChange={onSortChange}
        >
          <option value="">Sort</option>
          <option value="name">Name</option>
          <option value="grade">Grade</option>
        </select>
      </div>
      <div className="toolbar-right">
        <Button variant="secondary" onClick={onThemeToggle}>
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </Button>
        <Button variant="toggle" onClick={onViewToggle}>
          {view === 'cards' ? 'List view' : 'Card view'}
        </Button>
        <Button variant="primary" onClick={onAddToggle}>
          {showAddForm ? 'Hide Form' : 'Add Student'}
        </Button>
      </div>
    </div>
  );
}
