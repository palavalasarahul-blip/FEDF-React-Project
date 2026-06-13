import React, { useState, useEffect } from 'react';
import { useNotifications } from '../context/NotificationContext';

/**
 * TeacherAvailability Component
 * Manage teacher availability - select teachers and assign available days and time slots
 * Allows defining when teachers are available for teaching
 */
const TeacherAvailability = () => {
  const { addNotification } = useNotifications();
  const [teachers, setTeachers] = useState([]);
  const [availability, setAvailability] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState('');
  const [selectedDays, setSelectedDays] = useState([]);
  const [timeSlots, setTimeSlots] = useState({
    start: '',
    end: '',
  });

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const timeOptions = [
    '08:00', '09:00', '10:00', '11:00', '12:00', '13:00',
    '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'
  ];

  const defaultTeachers = [
    { id: 1, teacherName: 'FEDF', employeeId: 'FEDF' },
    { id: 2, teacherName: 'DSA', employeeId: 'DSA' },
    { id: 3, teacherName: 'CFAI', employeeId: 'CFAI' },
    { id: 4, teacherName: 'MDSA', employeeId: 'MDSA' },
    { id: 5, teacherName: 'English', employeeId: 'ENG' },
    { id: 6, teacherName: 'German', employeeId: 'GER' },
    { id: 7, teacherName: 'GLB', employeeId: 'GLB' },
  ];

  // Load data from localStorage
  useEffect(() => {
    const savedTeachers = JSON.parse(localStorage.getItem('teachers') || '[]');
    if (savedTeachers.length === 0) {
      localStorage.setItem('teachers', JSON.stringify(defaultTeachers));
      setTeachers(defaultTeachers);
    } else {
      setTeachers(savedTeachers);
    }

    const savedAvailability = JSON.parse(localStorage.getItem('teacherAvailability') || '[]');
    setAvailability(savedAvailability);
  }, []);

  // Handle day selection
  const handleDayToggle = (day) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedTeacher || selectedDays.length === 0 || !timeSlots.start || !timeSlots.end) {
      alert('Please fill in all required fields');
      return;
    }

    if (timeSlots.start >= timeSlots.end) {
      alert('End time must be after start time');
      return;
    }

    const availabilityRecord = {
      id: Date.now(),
      teacherId: selectedTeacher,
      teacherName: teachers.find(t => t.id === parseInt(selectedTeacher))?.teacherName,
      days: selectedDays,
      startTime: timeSlots.start,
      endTime: timeSlots.end,
      createdAt: new Date().toISOString(),
    };

    const updatedAvailability = [...availability, availabilityRecord];
    setAvailability(updatedAvailability);
    localStorage.setItem('teacherAvailability', JSON.stringify(updatedAvailability));

    addNotification({
      type: 'success',
      title: 'Availability Added',
      message: `Availability for ${availabilityRecord.teacherName} has been set.`,
    });

    // Reset form
    setSelectedTeacher('');
    setSelectedDays([]);
    setTimeSlots({ start: '', end: '' });
  };

  // Handle delete
  const handleDelete = (id) => {
    const updatedAvailability = availability.filter(av => av.id !== id);
    setAvailability(updatedAvailability);
    localStorage.setItem('teacherAvailability', JSON.stringify(updatedAvailability));
    addNotification({
      type: 'warning',
      title: 'Availability Deleted',
      message: 'Teacher availability has been removed.',
    });
  };

  // Get teacher name by ID
  const getTeacherName = (teacherId) => {
    const teacher = teachers.find(t => t.id === parseInt(teacherId));
    return teacher ? teacher.teacherName : 'Unknown';
  };

  return (
    <div>
      {/* Page Header */}
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '600', color: '#202124', marginBottom: '10px' }}>
          ⏰ Teacher Availability
        </h1>
        <p style={{ color: '#5f6368' }}>
          Set available days and time slots for each teacher
        </p>
      </div>

      {/* Form */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <div className="card-header">➕ Set Teacher Availability</div>
        <form onSubmit={handleSubmit}>
          {/* Teacher Selection */}
          <div className="form-group">
            <label className="form-label">👨‍🏫 Select Teacher *</label>
            <select
              className="form-select"
              value={selectedTeacher}
              onChange={(e) => setSelectedTeacher(e.target.value)}
              required
            >
              <option value="">Choose a teacher...</option>
              {teachers.map(teacher => (
                <option key={teacher.id} value={teacher.id}>
                  {teacher.teacherName} ({teacher.employeeId})
                </option>
              ))}
            </select>
          </div>

          {/* Days Selection */}
          <div className="form-group">
            <label className="form-label">📅 Available Days *</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '10px' }}>
              {daysOfWeek.map(day => (
                <label
                  key={day}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '10px',
                    border: '1px solid #dadce0',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    backgroundColor: selectedDays.includes(day) ? '#e3f2fd' : 'white',
                    borderColor: selectedDays.includes(day) ? '#1a73e8' : '#dadce0',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={selectedDays.includes(day)}
                    onChange={() => handleDayToggle(day)}
                    style={{ marginRight: '8px', cursor: 'pointer' }}
                  />
                  {day}
                </label>
              ))}
            </div>
          </div>

          {/* Time Slots */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">⏱️ Start Time *</label>
              <select
                className="form-select"
                value={timeSlots.start}
                onChange={(e) => setTimeSlots(prev => ({ ...prev, start: e.target.value }))}
                required
              >
                <option value="">Select start time...</option>
                {timeOptions.map(time => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">⏱️ End Time *</label>
              <select
                className="form-select"
                value={timeSlots.end}
                onChange={(e) => setTimeSlots(prev => ({ ...prev, end: e.target.value }))}
                required
              >
                <option value="">Select end time...</option>
                {timeOptions.map(time => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="submit" className="btn btn-primary">
              💾 Set Availability
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setSelectedTeacher('');
                setSelectedDays([]);
                setTimeSlots({ start: '', end: '' });
              }}
            >
              Clear
            </button>
          </div>
        </form>
      </div>

      {/* Availability Table */}
      {availability.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">⏰</div>
          <div className="empty-state-title">No Availability Set</div>
          <p>Set availability for teachers to schedule their classes</p>
        </div>
      ) : (
        <div className="card">
          <div className="card-header">📋 Teacher Availability Schedule</div>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Teacher Name</th>
                  <th>Available Days</th>
                  <th>Time Slot</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {availability.map((av) => (
                  <tr key={av.id}>
                    <td>
                      <strong>{getTeacherName(av.teacherId)}</strong>
                    </td>
                    <td>
                      <div style={{ fontSize: '12px' }}>
                        {av.days.join(', ')}
                      </div>
                    </td>
                    <td>
                      <span className="badge primary">
                        {av.startTime} - {av.endTime}
                      </span>
                    </td>
                    <td>
                      <span className="badge success">✅ Active</span>
                    </td>
                    <td>
                      <button
                        className="table-action-btn delete"
                        onClick={() => handleDelete(av.id)}
                      >
                        🗑️ Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Summary Card */}
      <div className="card" style={{ marginTop: '30px' }}>
        <div className="card-header">📊 Availability Summary</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', padding: '20px 0' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '12px', color: '#5f6368', marginBottom: '8px' }}>Teachers with Availability</div>
            <div style={{ fontSize: '28px', fontWeight: '600', color: '#1a73e8' }}>
              {new Set(availability.map(a => a.teacherId)).size}
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '12px', color: '#5f6368', marginBottom: '8px' }}>Total Slots</div>
            <div style={{ fontSize: '28px', fontWeight: '600', color: '#34a853' }}>
              {availability.length}
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '12px', color: '#5f6368', marginBottom: '8px' }}>Coverage</div>
            <div style={{ fontSize: '28px', fontWeight: '600', color: '#fbbc04' }}>
              {teachers.length > 0 ? Math.round((new Set(availability.map(a => a.teacherId)).size / teachers.length) * 100) : 0}%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherAvailability;
