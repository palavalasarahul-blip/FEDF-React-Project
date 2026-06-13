import React, { useState, useEffect } from 'react';

/**
 * Reports Component
 * Generate timetable summaries and room utilization reports
 * Export data to CSV format
 */
const Reports = () => {
  const [timetables, setTimetables] = useState([]);
  const [entries, setEntries] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [selectedReport, setSelectedReport] = useState('summary');
  const [reportData, setReportData] = useState([]);

  // Load data
  useEffect(() => {
    setTimetables(JSON.parse(localStorage.getItem('timetables') || '[]'));
    setEntries(JSON.parse(localStorage.getItem('timetableEntries') || '[]'));
    setTeachers(JSON.parse(localStorage.getItem('teachers') || '[]'));
    setRooms(JSON.parse(localStorage.getItem('rooms') || '[]'));
    setSubjects(JSON.parse(localStorage.getItem('subjects') || '[]'));
  }, []);

  // Generate report based on selection
  useEffect(() => {
    if (selectedReport === 'summary') {
      generateSummaryReport();
    } else if (selectedReport === 'utilization') {
      generateUtilizationReport();
    } else if (selectedReport === 'teacher') {
      generateTeacherReport();
    }
  }, [selectedReport, timetables, entries, teachers, rooms, subjects]);

  const generateSummaryReport = () => {
    const data = timetables.map(tt => {
      const ttEntries = entries.filter(e => e.timetableId === tt.id);
      return {
        name: tt.timetableName,
        startDate: tt.startDate,
        endDate: tt.endDate,
        status: tt.isActive ? 'Active' : 'Inactive',
        totalEntries: ttEntries.length,
        totalHours: ttEntries.reduce((acc, e) => {
          const start = parseInt(e.startTime.split(':')[0]);
          const end = parseInt(e.endTime.split(':')[0]);
          return acc + (end - start);
        }, 0),
      };
    });
    setReportData(data);
  };

  const generateUtilizationReport = () => {
    const utilization = rooms.map(room => {
      const usageCount = entries.filter(e => e.room === room.id).length;
      const daysCount = new Set(entries.filter(e => e.room === room.id).map(e => e.day)).size;
      const utilizationPercent = (usageCount > 0 ? Math.round((daysCount / 6) * 100) : 0);
      
      return {
        roomName: room.roomName,
        capacity: room.capacity,
        type: room.type,
        usageCount,
        daysUsed: daysCount,
        utilizationPercent,
      };
    });
    setReportData(utilization);
  };

  const generateTeacherReport = () => {
    const data = teachers.map(teacher => {
      const teacherEntries = entries.filter(e => e.teacher === teacher.id);
      const totalHours = teacherEntries.reduce((acc, e) => {
        const start = parseInt(e.startTime.split(':')[0]);
        const end = parseInt(e.endTime.split(':')[0]);
        return acc + (end - start);
      }, 0);
      
      return {
        teacherName: teacher.teacherName,
        employeeId: teacher.employeeId,
        department: teacher.department,
        classesAssigned: teacherEntries.length,
        totalHours,
        daysInvolved: new Set(teacherEntries.map(e => e.day)).size,
      };
    });
    setReportData(data);
  };

  // CSV Export function
  const exportToCSV = () => {
    if (reportData.length === 0) {
      alert('No data to export');
      return;
    }

    const headers = Object.keys(reportData[0]);
    const rows = reportData.map(row => headers.map(header => row[header]));

    let csv = headers.join(',') + '\n';
    rows.forEach(row => {
      csv += row.join(',') + '\n';
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedReport}-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '600', color: '#202124', marginBottom: '10px' }}>
          📈 Reports & Analytics
        </h1>
        <p style={{ color: '#5f6368' }}>
          Generate comprehensive reports and export data
        </p>
      </div>

      {/* Report Selection */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <div className="card-header">📋 Select Report Type</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px', padding: '15px 0' }}>
          <button
            onClick={() => setSelectedReport('summary')}
            style={{
              padding: '15px',
              border: '1px solid #dadce0',
              borderRadius: '8px',
              background: selectedReport === 'summary' ? '#1a73e8' : 'white',
              color: selectedReport === 'summary' ? 'white' : '#202124',
              cursor: 'pointer',
              fontWeight: '600',
            }}
          >
            📅 Timetable Summary
          </button>
          <button
            onClick={() => setSelectedReport('utilization')}
            style={{
              padding: '15px',
              border: '1px solid #dadce0',
              borderRadius: '8px',
              background: selectedReport === 'utilization' ? '#1a73e8' : 'white',
              color: selectedReport === 'utilization' ? 'white' : '#202124',
              cursor: 'pointer',
              fontWeight: '600',
            }}
          >
            🏫 Room Utilization
          </button>
          <button
            onClick={() => setSelectedReport('teacher')}
            style={{
              padding: '15px',
              border: '1px solid #dadce0',
              borderRadius: '8px',
              background: selectedReport === 'teacher' ? '#1a73e8' : 'white',
              color: selectedReport === 'teacher' ? 'white' : '#202124',
              cursor: 'pointer',
              fontWeight: '600',
            }}
          >
            👨‍🏫 Teacher Load
          </button>
        </div>
      </div>

      {/* Export Button */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button
          className="btn btn-primary"
          onClick={exportToCSV}
          disabled={reportData.length === 0}
        >
          📥 Export to CSV
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => window.print()}
        >
          🖨️ Print Report
        </button>
      </div>

      {/* Report Display */}
      {reportData.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📊</div>
          <div className="empty-state-title">No Data Available</div>
          <p>Create some timetable entries to generate reports</p>
        </div>
      ) : (
        <div className="card">
          <div className="card-header">
            {selectedReport === 'summary' && '📅 Timetable Summary'}
            {selectedReport === 'utilization' && '🏫 Room Utilization Report'}
            {selectedReport === 'teacher' && '👨‍🏫 Teacher Load Report'}
          </div>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  {Object.keys(reportData[0]).map(header => (
                    <th key={header}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {reportData.map((row, idx) => (
                  <tr key={idx}>
                    {Object.values(row).map((cell, cellIdx) => (
                      <td key={cellIdx}>
                        {typeof cell === 'number' && header === 'utilizationPercent'
                          ? `${cell}%`
                          : String(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Statistics */}
      {reportData.length > 0 && (
        <div className="grid grid-3" style={{ marginTop: '30px' }}>
          {selectedReport === 'summary' && (
            <>
              <div className="stat-card">
                <div className="stat-label">Total Timetables</div>
                <div className="stat-number">{reportData.length}</div>
              </div>
              <div className="stat-card success">
                <div className="stat-label">Total Entries</div>
                <div className="stat-number">
                  {reportData.reduce((acc, r) => acc + r.totalEntries, 0)}
                </div>
              </div>
              <div className="stat-card warning">
                <div className="stat-label">Total Hours</div>
                <div className="stat-number">
                  {reportData.reduce((acc, r) => acc + r.totalHours, 0)}
                </div>
              </div>
            </>
          )}
          {selectedReport === 'utilization' && (
            <>
              <div className="stat-card">
                <div className="stat-label">Total Rooms</div>
                <div className="stat-number">{reportData.length}</div>
              </div>
              <div className="stat-card success">
                <div className="stat-label">Average Utilization</div>
                <div className="stat-number">
                  {Math.round(reportData.reduce((acc, r) => acc + r.utilizationPercent, 0) / reportData.length)}%
                </div>
              </div>
              <div className="stat-card warning">
                <div className="stat-label">Highly Utilized</div>
                <div className="stat-number">
                  {reportData.filter(r => r.utilizationPercent >= 70).length}
                </div>
              </div>
            </>
          )}
          {selectedReport === 'teacher' && (
            <>
              <div className="stat-card">
                <div className="stat-label">Total Teachers</div>
                <div className="stat-number">{reportData.length}</div>
              </div>
              <div className="stat-card success">
                <div className="stat-label">Avg Classes Assigned</div>
                <div className="stat-number">
                  {Math.round(reportData.reduce((acc, r) => acc + r.classesAssigned, 0) / reportData.length)}
                </div>
              </div>
              <div className="stat-card warning">
                <div className="stat-label">Avg Hours</div>
                <div className="stat-number">
                  {Math.round(reportData.reduce((acc, r) => acc + r.totalHours, 0) / reportData.length)}
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Reports;
