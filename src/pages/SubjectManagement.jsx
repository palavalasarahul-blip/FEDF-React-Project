import React, { useState, useEffect } from 'react';
import { useNotifications } from '../context/NotificationContext';

/**
 * SubjectManagement Component
 * Manage academic subjects and courses
 * CRUD operations for subjects with credits and departments
 */
const SubjectManagement = () => {
  const { addNotification } = useNotifications();
  const [subjects, setSubjects] = useState([]);
  const [filteredSubjects, setFilteredSubjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    subjectName: '',
    subjectCode: '',
    credits: '',
    department: '',
    hoursPerWeek: '',
    level: '',
    prerequisites: '',
  });

  // Load subjects from localStorage
  useEffect(() => {
    const savedSubjects = JSON.parse(localStorage.getItem('subjects') || '[]');
    setSubjects(savedSubjects);
    setFilteredSubjects(savedSubjects);
  }, []);

  // Filter subjects based on search
  useEffect(() => {
    const filtered = subjects.filter(
      (subject) =>
        subject.subjectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        subject.subjectCode.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredSubjects(filtered);
  }, [searchTerm, subjects]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.subjectName || !formData.subjectCode || !formData.credits) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingId) {
      const updatedSubjects = subjects.map((subject) =>
        subject.id === editingId ? { ...formData, id: editingId } : subject
      );
      setSubjects(updatedSubjects);
      localStorage.setItem('subjects', JSON.stringify(updatedSubjects));
      addNotification({
        type: 'success',
        title: 'Subject Updated',
        message: `${formData.subjectName} has been updated successfully.`,
      });
      setEditingId(null);
    } else {
      const newSubject = {
        id: Date.now(),
        ...formData,
      };
      const updatedSubjects = [...subjects, newSubject];
      setSubjects(updatedSubjects);
      localStorage.setItem('subjects', JSON.stringify(updatedSubjects));
      addNotification({
        type: 'success',
        title: 'Subject Added',
        message: `${formData.subjectName} has been added successfully.`,
      });
    }

    setFormData({
      subjectName: '',
      subjectCode: '',
      credits: '',
      department: '',
      hoursPerWeek: '',
      level: '',
      prerequisites: '',
    });
    setShowForm(false);
  };

  const handleEdit = (subject) => {
    setFormData(subject);
    setEditingId(subject.id);
    setShowForm(true);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      const updatedSubjects = subjects.filter((subject) => subject.id !== id);
      setSubjects(updatedSubjects);
      localStorage.setItem('subjects', JSON.stringify(updatedSubjects));
      addNotification({
        type: 'warning',
        title: 'Subject Deleted',
        message: `${name} has been deleted.`,
      });
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div style={{ marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: '600', color: '#202124', marginBottom: '10px' }}>
            📚 Subject Management
          </h1>
          <p style={{ color: '#5f6368' }}>
            Manage academic subjects, courses, and curricula
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            setShowForm(!showForm);
            setEditingId(null);
            setFormData({
              subjectName: '',
              subjectCode: '',
              credits: '',
              department: '',
              hoursPerWeek: '',
              level: '',
              prerequisites: '',
            });
          }}
        >
          {showForm ? '✕ Cancel' : '➕ Add Subject'}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="card" style={{ marginBottom: '30px' }}>
          <div className="card-header">
            {editingId ? '✏️ Edit Subject' : '➕ Add New Subject'}
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Subject Name *</label>
                <input
                  type="text"
                  name="subjectName"
                  className="form-input"
                  placeholder="e.g., Data Structures"
                  value={formData.subjectName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Subject Code *</label>
                <input
                  type="text"
                  name="subjectCode"
                  className="form-input"
                  placeholder="e.g., CS-101"
                  value={formData.subjectCode}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Credits *</label>
                <input
                  type="number"
                  name="credits"
                  className="form-input"
                  placeholder="e.g., 3"
                  value={formData.credits}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Hours Per Week</label>
                <input
                  type="number"
                  name="hoursPerWeek"
                  className="form-input"
                  placeholder="e.g., 4"
                  value={formData.hoursPerWeek}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Department</label>
                <input
                  type="text"
                  name="department"
                  className="form-input"
                  placeholder="e.g., Computer Science"
                  value={formData.department}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Level</label>
                <select
                  name="level"
                  className="form-select"
                  value={formData.level}
                  onChange={handleInputChange}
                >
                  <option value="">Select Level</option>
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year</option>
                  <option>Masters</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Prerequisites</label>
              <input
                type="text"
                name="prerequisites"
                className="form-input"
                placeholder="e.g., CS-100, MA-101"
                value={formData.prerequisites}
                onChange={handleInputChange}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn btn-primary">
                💾 {editingId ? 'Update Subject' : 'Add Subject'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setFormData({
                    subjectName: '',
                    subjectCode: '',
                    credits: '',
                    department: '',
                    hoursPerWeek: '',
                    level: '',
                    prerequisites: '',
                  });
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search Bar */}
      <div className="search-box" style={{ marginBottom: '20px' }}>
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Search by subject name or code..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <span style={{ color: '#5f6368', padding: '10px 0' }}>
          Total Subjects: {filteredSubjects.length}
        </span>
      </div>

      {/* Subjects Table */}
      {filteredSubjects.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📚</div>
          <div className="empty-state-title">No Subjects Found</div>
          <p>Start by adding your first subject</p>
        </div>
      ) : (
        <div className="card">
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Subject Name</th>
                  <th>Code</th>
                  <th>Credits</th>
                  <th>Department</th>
                  <th>Level</th>
                  <th>Hours/Week</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubjects.map((subject) => (
                  <tr key={subject.id}>
                    <td>{subject.subjectName}</td>
                    <td><span className="badge primary">{subject.subjectCode}</span></td>
                    <td>{subject.credits}</td>
                    <td>{subject.department}</td>
                    <td><small>{subject.level}</small></td>
                    <td>{subject.hoursPerWeek}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="table-action-btn edit"
                          onClick={() => handleEdit(subject)}
                        >
                          ✏️ Edit
                        </button>
                        <button
                          className="table-action-btn delete"
                          onClick={() => handleDelete(subject.id, subject.subjectName)}
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubjectManagement;
