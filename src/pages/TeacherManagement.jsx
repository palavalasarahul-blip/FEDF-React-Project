import React, { useState, useEffect } from 'react';
import { useNotifications } from '../context/NotificationContext';

/**
 * TeacherManagement Component
 * Manage teacher information and profiles
 * CRUD operations for teachers with department and email details
 */
const TeacherManagement = () => {
  const { addNotification } = useNotifications();
  const [teachers, setTeachers] = useState([]);
  const [filteredTeachers, setFilteredTeachers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    teacherName: '',
    email: '',
    employeeId: '',
    department: '',
    specialization: '',
    qualification: '',
    phone: '',
  });

  // Load teachers from localStorage
  useEffect(() => {
    const savedTeachers = JSON.parse(localStorage.getItem('teachers') || '[]');
    setTeachers(savedTeachers);
    setFilteredTeachers(savedTeachers);
  }, []);

  // Filter teachers based on search
  useEffect(() => {
    const filtered = teachers.filter(
      (teacher) =>
        teacher.teacherName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.employeeId.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredTeachers(filtered);
  }, [searchTerm, teachers]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.teacherName || !formData.email || !formData.employeeId) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingId) {
      const updatedTeachers = teachers.map((teacher) =>
        teacher.id === editingId ? { ...formData, id: editingId } : teacher
      );
      setTeachers(updatedTeachers);
      localStorage.setItem('teachers', JSON.stringify(updatedTeachers));
      addNotification({
        type: 'success',
        title: 'Teacher Updated',
        message: `${formData.teacherName} has been updated successfully.`,
      });
      setEditingId(null);
    } else {
      const newTeacher = {
        id: Date.now(),
        ...formData,
      };
      const updatedTeachers = [...teachers, newTeacher];
      setTeachers(updatedTeachers);
      localStorage.setItem('teachers', JSON.stringify(updatedTeachers));
      addNotification({
        type: 'success',
        title: 'Teacher Added',
        message: `${formData.teacherName} has been added successfully.`,
      });
    }

    setFormData({
      teacherName: '',
      email: '',
      employeeId: '',
      department: '',
      specialization: '',
      qualification: '',
      phone: '',
    });
    setShowForm(false);
  };

  const handleEdit = (teacher) => {
    setFormData(teacher);
    setEditingId(teacher.id);
    setShowForm(true);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      const updatedTeachers = teachers.filter((teacher) => teacher.id !== id);
      setTeachers(updatedTeachers);
      localStorage.setItem('teachers', JSON.stringify(updatedTeachers));
      addNotification({
        type: 'warning',
        title: 'Teacher Deleted',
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
            👨‍🏫 Teacher Management
          </h1>
          <p style={{ color: '#5f6368' }}>
            Manage faculty information, departments, and qualifications
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            setShowForm(!showForm);
            setEditingId(null);
            setFormData({
              teacherName: '',
              email: '',
              employeeId: '',
              department: '',
              specialization: '',
              qualification: '',
              phone: '',
            });
          }}
        >
          {showForm ? '✕ Cancel' : '➕ Add Teacher'}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="card" style={{ marginBottom: '30px' }}>
          <div className="card-header">
            {editingId ? '✏️ Edit Teacher' : '➕ Add New Teacher'}
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Teacher Name *</label>
                <input
                  type="text"
                  name="teacherName"
                  className="form-input"
                  placeholder="e.g., Dr. John Smith"
                  value={formData.teacherName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Employee ID *</label>
                <input
                  type="text"
                  name="employeeId"
                  className="form-input"
                  placeholder="e.g., T001"
                  value={formData.employeeId}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Email *</label>
                <input
                  type="email"
                  name="email"
                  className="form-input"
                  placeholder="e.g., john@university.edu"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  className="form-input"
                  placeholder="e.g., +1 (555) 123-4567"
                  value={formData.phone}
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
                <label className="form-label">Specialization</label>
                <input
                  type="text"
                  name="specialization"
                  className="form-input"
                  placeholder="e.g., AI and Machine Learning"
                  value={formData.specialization}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Qualification</label>
              <input
                type="text"
                name="qualification"
                className="form-input"
                placeholder="e.g., Ph.D. in Computer Science"
                value={formData.qualification}
                onChange={handleInputChange}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn btn-primary">
                💾 {editingId ? 'Update Teacher' : 'Add Teacher'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setFormData({
                    teacherName: '',
                    email: '',
                    employeeId: '',
                    department: '',
                    specialization: '',
                    qualification: '',
                    phone: '',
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
          placeholder="🔍 Search by name, email, or ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <span style={{ color: '#5f6368', padding: '10px 0' }}>
          Total Teachers: {filteredTeachers.length}
        </span>
      </div>

      {/* Teachers Table */}
      {filteredTeachers.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">👨‍🏫</div>
          <div className="empty-state-title">No Teachers Found</div>
          <p>Start by adding your first teacher</p>
        </div>
      ) : (
        <div className="card">
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Employee ID</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Phone</th>
                  <th>Specialization</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredTeachers.map((teacher) => (
                  <tr key={teacher.id}>
                    <td>{teacher.teacherName}</td>
                    <td><span className="badge primary">{teacher.employeeId}</span></td>
                    <td><small>{teacher.email}</small></td>
                    <td>{teacher.department}</td>
                    <td>{teacher.phone}</td>
                    <td><small>{teacher.specialization}</small></td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="table-action-btn edit"
                          onClick={() => handleEdit(teacher)}
                        >
                          ✏️ Edit
                        </button>
                        <button
                          className="table-action-btn delete"
                          onClick={() => handleDelete(teacher.id, teacher.teacherName)}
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

export default TeacherManagement;
