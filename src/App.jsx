import { useState, useEffect } from 'react';
import Header from './components/Header';
import Toolbar from './components/Toolbar';
import AddStudentForm from './components/AddStudentForm';
import StudentList from './components/StudentList';
import './App.css';

function App() {
  // core data state. persisted to localStorage as bonus
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('students');
    return saved ? JSON.parse(saved) : [];
  });

  const [searchText, setSearchText] = useState('');
  const [filterCourse, setFilterCourse] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [sortOption, setSortOption] = useState('');
  const [view, setView] = useState('cards'); // or 'rows'
  const [showAddForm, setShowAddForm] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });


  // persist students
  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  // update theme on body and persist
  useEffect(() => {
    document.body.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const addStudent = (student) => {
    const id = Date.now();
    setStudents((prev) => [...prev, { ...student, id }]);
  };

  const removeStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const togglePresence = (id) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, isPresent: !s.isPresent } : s
      )
    );
  };

  // derived list according to search/filter/sort
  const displayed = students
    .filter((s) =>
      s.name.toLowerCase().includes(searchText.toLowerCase())
    )
    .filter((s) =>
      filterCourse ? s.course === filterCourse : true
    )
    .filter((s) =>
      filterStatus
        ? filterStatus === 'present'
          ? s.isPresent
          : !s.isPresent
        : true
    );

  if (sortOption) {
    displayed.sort((a, b) => {
      if (sortOption === 'name') return a.name.localeCompare(b.name);
      if (sortOption === 'grade') return b.grade - a.grade;
      return 0;
    });
  }

  return (
    <div className="app-container">
      <Header title="Student Directory" subtitle="Manage your class" />
      <Toolbar
        searchText={searchText}
        onSearchChange={(e) => setSearchText(e.target.value)}
        filterCourse={filterCourse}
        onFilterCourseChange={(e) => setFilterCourse(e.target.value)}
        filterStatus={filterStatus}
        onFilterStatusChange={(e) => setFilterStatus(e.target.value)}
        sortOption={sortOption}
        onSortChange={(e) => setSortOption(e.target.value)}
        view={view}
        onViewToggle={() => setView((v) => (v === 'cards' ? 'rows' : 'cards'))}
        onAddToggle={() => setShowAddForm((s) => !s)}
        showAddForm={showAddForm}
        theme={theme}
        onThemeToggle={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
      />
      {showAddForm && (
        <AddStudentForm
          onAdd={addStudent}
          onCancel={() => setShowAddForm(false)}
        />
      )}
      {students.length === 0 && (
        <p className="empty-message">No students in the directory. Add some!</p>
      )}
      {students.length > 0 && displayed.length === 0 && (
        <p className="empty-message">No students match the current criteria.</p>
      )}
      <StudentList
        students={displayed}
        view={view}
        onToggle={togglePresence}
        onRemove={removeStudent}
      />
    </div>
  );
}

export default App
