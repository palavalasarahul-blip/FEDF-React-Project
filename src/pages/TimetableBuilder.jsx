import React, { useState, useEffect } from 'react';
import { useNotifications } from '../context/NotificationContext';
import ConflictTable from '../components/ConflictTable';
import WarningModal from '../components/WarningModal';

/**
 * TimetableBuilder Component
 * Create and manage timetables with conflict detection
 * Assign teachers, subjects, rooms, and time slots
 * Automatically detects scheduling conflicts
 */
const TimetableBuilder = () => {
  const { addNotification, addConflict, conflicts, removeConflict } = useNotifications();
  const [timetables, setTimetables] = useState([]);
  const [entries, setEntries] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');
  const [selectedTimetable, setSelectedTimetable] = useState('');

  const [rooms, setRooms] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [subjects, setSubjects] = useState([]);

  const [formData, setFormData] = useState({
    timetableName: '',
    startDate: '',
    endDate: '',
    isActive: false,
  });

  const [entryData, setEntryData] = useState({
    teacher: '',
    subject: '',
    room: '',
    day: 'Monday',
    startTime: '',
    endTime: '',
    timetableId: '',
  });

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const timeOptions = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];

  // Load data
  useEffect(() => {
    setRooms(JSON.parse(localStorage.getItem('rooms') || '[]'));
    setTeachers(JSON.parse(localStorage.getItem('teachers') || '[]'));
    setSubjects(JSON.parse(localStorage.getItem('subjects') || '[]'));
    setTimetables(JSON.parse(localStorage.getItem('timetables') || '[]'));
    setEntries(JSON.parse(localStorage.getItem('timetableEntries') || '[]'));
  }, []);

  // Detect conflicts
  const detectConflicts = (newEntry) => {
    const detectedConflicts = [];

    entries.forEach(entry => {
      if (entry.timetableId !== newEntry.timetableId) return;

      // Same teacher, overlapping time
      if (entry.teacher === newEntry.teacher && 
          entry.day === newEntry.day &&
          !(newEntry.endTime <= entry.startTime || newEntry.startTime >= entry.endTime)) {
        detectedConflicts.push({
          type: 'Teacher Conflict',
          message: `Teacher is already assigned for this time slot`,
          teacher: newEntry.teacher,
          timeSlot: `${newEntry.day} ${newEntry.startTime}-${newEntry.endTime}`,
          severity: 'critical',
        });
      }

      // Same room, overlapping time
      if (entry.room === newEntry.room &&
          entry.day === newEntry.day &&
          !(newEntry.endTime <= entry.startTime || newEntry.startTime >= entry.endTime)) {
        detectedConflicts.push({
          type: 'Room Conflict',
          message: `Room is already booked for this time slot`,
          room: newEntry.room,
          timeSlot: `${newEntry.day} ${newEntry.startTime}-${newEntry.endTime}`,
          severity: 'critical',
        });
      }
    });

    return detectedConflicts;
  };

  // Create new timetable
  const handleCreateTimetable = (e) => {
    e.preventDefault();

    if (!formData.timetableName || !formData.startDate || !formData.endDate) {
      alert('Please fill in all required fields');
      return;
    }

    const newTimetable = {
      id: Date.now(),
      ...formData,
    };

    const updatedTimetables = [...timetables, newTimetable];
    setTimetables(updatedTimetables);
    localStorage.setItem('timetables', JSON.stringify(updatedTimetables));

    addNotification({
      type: 'success',
      title: 'Timetable Created',
      message: `${formData.timetableName} has been created.`,
    });

    setFormData({
      timetableName: '',
      startDate: '',
      endDate: '',
      isActive: false,
    });
  };

  // Add entry to timetable
  const handleAddEntry = (e) => {
    e.preventDefault();

    if (!entryData.teacher || !entryData.subject || !entryData.room || !entryData.startTime || !entryData.endTime || !selectedTimetable) {
      alert('Please fill in all required fields');
      return;
    }

    const newEntry = {
      id: Date.now(),
      ...entryData,
      timetableId: selectedTimetable,
    };

    // Check for conflicts
    const foundConflicts = detectConflicts(newEntry);

    if (foundConflicts.length > 0) {
      setWarningMessage(`Found ${foundConflicts.length} conflict(s). Do you want to add anyway?`);
      setShowWarning(true);

      // Store the new entry temporarily for confirmation
      window.pendingEntry = newEntry;
      window.pendingConflicts = foundConflicts;
      return;
    }

    // No conflicts, add entry
    addEntryToTimetable(newEntry);
  };

  // Add entry (called after conflict confirmation)
  const addEntryToTimetable = (newEntry) => {
    const updatedEntries = [...entries, newEntry];
    setEntries(updatedEntries);
    localStorage.setItem('timetableEntries', JSON.stringify(updatedEntries));

    addNotification({
      type: 'success',
      title: 'Entry Added',
      message: 'Timetable entry has been added successfully.',
    });

    setEntryData({
      teacher: '',
      subject: '',
      room: '',
      day: 'Monday',
      startTime: '',
      endTime: '',
      timetableId: '',
    });
  };

  // Handle warning confirmation
  const handleWarningConfirm = () => {
    if (window.pendingConflicts) {
      window.pendingConflicts.forEach(conflict => {
        addConflict(conflict);
      });
    }
    addEntryToTimetable(window.pendingEntry);
    setShowWarning(false);
  };

  return (
    <div>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '600', color: '#202124', marginBottom: '10px' }}>
          📅 Timetable Builder
        </h1>
        <p style={{ color: '#5f6368' }}>
          Create and manage timetables with automatic conflict detection
        </p>
      </div>

      {/* Create Timetable Section */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <div className="card-header">➕ Create New Timetable</div>
        <form onSubmit={handleCreateTimetable}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Timetable Name *</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g., Spring 2024 Schedule"
                value={formData.timetableName}
                onChange={(e) => setFormData(prev => ({ ...prev, timetableName: e.target.value }))}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Start Date *</label>
              <input
                type="date"
                className="form-input"
                value={formData.startDate}
                onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">End Date *</label>
              <input
                type="date"
                className="form-input"
                value={formData.endDate}
                onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                required
              />
            </div>
            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', marginTop: '32px' }}>
                <input
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
                />
                <span>Set as Active</span>
              </label>
            </div>
          </div>

          <button type="submit" className="btn btn-primary">
            📋 Create Timetable
          </button>
        </form>
      </div>

      {/* Add Entries Section */}
      {timetables.length > 0 && (
        <div className="card" style={{ marginBottom: '30px' }}>
          <div className="card-header">➕ Add Timetable Entry</div>
          <form onSubmit={handleAddEntry}>
            <div className="form-group">
              <label className="form-label">Select Timetable *</label>
              <select
                className="form-select"
                value={selectedTimetable}
                onChange={(e) => setSelectedTimetable(e.target.value)}
                required
              >
                <option value="">Choose a timetable...</option>
                {timetables.map(tt => (
                  <option key={tt.id} value={tt.id}>{tt.timetableName}</option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Teacher *</label>
                <select
                  className="form-select"
                  value={entryData.teacher}
                  onChange={(e) => setEntryData(prev => ({ ...prev, teacher: e.target.value }))}
                  required
                >
                  <option value="">Select teacher...</option>
                  {teachers.map(t => (
                    <option key={t.id} value={t.id}>{t.teacherName}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Subject *</label>
                <select
                  className="form-select"
                  value={entryData.subject}
                  onChange={(e) => setEntryData(prev => ({ ...prev, subject: e.target.value }))}
                  required
                >
                  <option value="">Select subject...</option>
                  {subjects.map(s => (
                    <option key={s.id} value={s.id}>{s.subjectName}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Room *</label>
                <select
                  className="form-select"
                  value={entryData.room}
                  onChange={(e) => setEntryData(prev => ({ ...prev, room: e.target.value }))}
                  required
                >
                  <option value="">Select room...</option>
                  {rooms.map(r => (
                    <option key={r.id} value={r.id}>{r.roomName} ({r.capacity} seats)</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Day *</label>
                <select
                  className="form-select"
                  value={entryData.day}
                  onChange={(e) => setEntryData(prev => ({ ...prev, day: e.target.value }))}
                >
                  {days.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Start Time *</label>
                <select
                  className="form-select"
                  value={entryData.startTime}
                  onChange={(e) => setEntryData(prev => ({ ...prev, startTime: e.target.value }))}
                  required
                >
                  <option value="">Select start time...</option>
                  {timeOptions.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">End Time *</label>
                <select
                  className="form-select"
                  value={entryData.endTime}
                  onChange={(e) => setEntryData(prev => ({ ...prev, endTime: e.target.value }))}
                  required
                >
                  <option value="">Select end time...</option>
                  {timeOptions.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-primary">
              ➕ Add Entry
            </button>
          </form>
        </div>
      )}

      {/* Conflicts Section */}
      {conflicts.length > 0 && (
        <div style={{ marginBottom: '30px' }}>
          <ConflictTable conflicts={conflicts} />
        </div>
      )}

      {/* Timetables List */}
      {timetables.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📅</div>
          <div className="empty-state-title">No Timetables Created</div>
          <p>Create your first timetable above</p>
        </div>
      ) : (
        <div className="card">
          <div className="card-header">📋 Created Timetables ({timetables.length})</div>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Timetable Name</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Status</th>
                  <th>Entries</th>
                </tr>
              </thead>
              <tbody>
                {timetables.map(tt => {
                  const ttEntries = entries.filter(e => e.timetableId === tt.id);
                  return (
                    <tr key={tt.id}>
                      <td>{tt.timetableName}</td>
                      <td>{tt.startDate}</td>
                      <td>{tt.endDate}</td>
                      <td>
                        <span className={`badge ${tt.isActive ? 'success' : 'warning'}`}>
                          {tt.isActive ? '✅ Active' : '⏳ Inactive'}
                        </span>
                      </td>
                      <td>{ttEntries.length} entries</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Warning Modal */}
      <WarningModal
        isOpen={showWarning}
        title="Scheduling Conflict Detected"
        message={warningMessage}
        onClose={() => setShowWarning(false)}
        onConfirm={handleWarningConfirm}
        confirmText="Add Anyway"
      />
    </div>
  );
};

export default TimetableBuilder;
