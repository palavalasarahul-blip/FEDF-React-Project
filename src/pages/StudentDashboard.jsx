import React, { useState, useEffect } from 'react';

/**
 * StudentDashboard Component
 * Allows students to view their weekly timetables
 * Search subjects and teachers, view notifications
 */
const StudentDashboard = () => {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState('subject');
  const [timetableEntries, setTimetableEntries] = useState([]);
  const [filteredEntries, setFilteredEntries] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [rooms, setRooms] = useState([]);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  // Load data
  useEffect(() => {
    setTimetableEntries(JSON.parse(localStorage.getItem('timetableEntries') || '[]'));
    setTeachers(JSON.parse(localStorage.getItem('teachers') || '[]'));
    setSubjects(JSON.parse(localStorage.getItem('subjects') || '[]'));
    setRooms(JSON.parse(localStorage.getItem('rooms') || '[]'));
  }, []);

  // Filter entries by selected day
  useEffect(() => {
    let filtered = timetableEntries.filter(e => e.day === selectedDay);

    if (searchTerm) {
      if (searchType === 'subject') {
        const subjectId = subjects.find(s => s.subjectName.toLowerCase().includes(searchTerm.toLowerCase()))?.id;
        filtered = filtered.filter(e => e.subject === subjectId || e.subject === parseInt(subjectId));
      } else if (searchType === 'teacher') {
        const teacherId = teachers.find(t => t.teacherName.toLowerCase().includes(searchTerm.toLowerCase()))?.id;
        filtered = filtered.filter(e => e.teacher === teacherId || e.teacher === parseInt(teacherId));
      }
    }

    setFilteredEntries(filtered.sort((a, b) => a.startTime.localeCompare(b.startTime)));
  }, [selectedDay, searchTerm, searchType, timetableEntries, subjects, teachers]);

  // Get name by ID
  const getTeacherName = (id) => teachers.find(t => t.id === parseInt(id))?.teacherName || 'Unknown';
  const getSubjectName = (id) => subjects.find(s => s.id === parseInt(id))?.subjectName || 'Unknown';
  const getRoomName = (id) => rooms.find(r => r.id === parseInt(id))?.roomName || 'Unknown';

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '600', color: '#202124', marginBottom: '10px' }}>
          👨‍🎓 Student Timetable
        </h1>
        <p style={{ color: '#5f6368' }}>
          View your weekly schedule and search for classes
        </p>
      </div>

      {/* Search Section */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <div className="card-header">🔍 Search Classes</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', padding: '20px 0' }}>
          <div>
            <label className="form-label">Search Type</label>
            <select
              className="form-select"
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
            >
              <option value="subject">By Subject</option>
              <option value="teacher">By Teacher</option>
            </select>
          </div>
          <div>
            <label className="form-label">Search Term</label>
            <input
              type="text"
              className="form-input"
              placeholder={`Search by ${searchType}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Day Selector */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <div className="card-header">📅 Select Day</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '10px', padding: '15px 0' }}>
          {days.map(day => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              style={{
                padding: '10px',
                border: '1px solid #dadce0',
                borderRadius: '8px',
                background: selectedDay === day ? '#1a73e8' : 'white',
                color: selectedDay === day ? 'white' : '#202124',
                cursor: 'pointer',
                fontWeight: selectedDay === day ? '600' : '500',
              }}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      {/* Timetable for Selected Day */}
      <div className="card">
        <div className="card-header">⏰ Classes on {selectedDay}</div>
        {filteredEntries.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <div className="empty-state-title">No Classes Scheduled</div>
            <p>No classes on {selectedDay}{searchTerm ? ' matching your search' : ''}</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '15px', padding: '15px 0' }}>
            {filteredEntries.map(entry => (
              <div
                key={entry.id}
                style={{
                  padding: '15px',
                  border: 'left 4px solid #1a73e8',
                  borderLeft: '4px solid #1a73e8',
                  borderRadius: '8px',
                  background: '#f8f9fa',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px' }}>
                  <div>
                    <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#202124', margin: '0 0 5px 0' }}>
                      📚 {getSubjectName(entry.subject)}
                    </h3>
                    <p style={{ color: '#5f6368', fontSize: '14px', margin: '0' }}>
                      👨‍🏫 Instructor: {getTeacherName(entry.teacher)}
                    </p>
                  </div>
                  <span className="badge primary">
                    {entry.startTime} - {entry.endTime}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '20px', marginTop: '10px', fontSize: '14px' }}>
                  <span>🏫 Room: {getRoomName(entry.room)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Weekly Summary */}
      <div className="card" style={{ marginTop: '30px' }}>
        <div className="card-header">📊 Weekly Summary</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px', padding: '15px 0' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '12px', color: '#5f6368', marginBottom: '8px' }}>Total Classes</div>
            <div style={{ fontSize: '28px', fontWeight: '600', color: '#1a73e8' }}>
              {timetableEntries.length}
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '12px', color: '#5f6368', marginBottom: '8px' }}>Unique Teachers</div>
            <div style={{ fontSize: '28px', fontWeight: '600', color: '#34a853' }}>
              {new Set(timetableEntries.map(e => e.teacher)).size}
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '12px', color: '#5f6368', marginBottom: '8px' }}>Unique Subjects</div>
            <div style={{ fontSize: '28px', fontWeight: '600', color: '#fbbc04' }}>
              {new Set(timetableEntries.map(e => e.subject)).size}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
