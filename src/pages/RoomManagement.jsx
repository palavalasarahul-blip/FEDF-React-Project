import React, { useState, useEffect } from 'react';
import { useNotifications } from '../context/NotificationContext';

/**
 * RoomManagement Component
 * Manage classrooms and lecture halls
 * CRUD operations: Create, Read, Update, Delete rooms
 * Features: Room capacity, room type, availability
 */
const RoomManagement = () => {
  const { addNotification } = useNotifications();
  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    roomName: '',
    roomCode: '',
    capacity: '',
    type: 'Classroom',
    floor: '',
    facilities: '',
    isAvailable: true,
  });

  // Load rooms from localStorage
  useEffect(() => {
    const savedRooms = JSON.parse(localStorage.getItem('rooms') || '[]');
    setRooms(savedRooms);
    setFilteredRooms(savedRooms);
  }, []);

  // Filter rooms based on search term
  useEffect(() => {
    const filtered = rooms.filter(
      (room) =>
        room.roomName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        room.roomCode.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredRooms(filtered);
  }, [searchTerm, rooms]);

  // Handle form input change
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.roomName || !formData.roomCode || !formData.capacity) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingId) {
      // Update existing room
      const updatedRooms = rooms.map((room) =>
        room.id === editingId ? { ...formData, id: editingId } : room
      );
      setRooms(updatedRooms);
      localStorage.setItem('rooms', JSON.stringify(updatedRooms));
      addNotification({
        type: 'success',
        title: 'Room Updated',
        message: `${formData.roomName} has been updated successfully.`,
      });
      setEditingId(null);
    } else {
      // Add new room
      const newRoom = {
        id: Date.now(),
        ...formData,
      };
      const updatedRooms = [...rooms, newRoom];
      setRooms(updatedRooms);
      localStorage.setItem('rooms', JSON.stringify(updatedRooms));
      addNotification({
        type: 'success',
        title: 'Room Added',
        message: `${formData.roomName} has been added successfully.`,
      });
    }

    // Reset form
    setFormData({
      roomName: '',
      roomCode: '',
      capacity: '',
      type: 'Classroom',
      floor: '',
      facilities: '',
      isAvailable: true,
    });
    setShowForm(false);
  };

  // Handle edit
  const handleEdit = (room) => {
    setFormData(room);
    setEditingId(room.id);
    setShowForm(true);
  };

  // Handle delete
  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      const updatedRooms = rooms.filter((room) => room.id !== id);
      setRooms(updatedRooms);
      localStorage.setItem('rooms', JSON.stringify(updatedRooms));
      addNotification({
        type: 'warning',
        title: 'Room Deleted',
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
            🏫 Room Management
          </h1>
          <p style={{ color: '#5f6368' }}>
            Manage classrooms, lecture halls, and other facilities
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            setShowForm(!showForm);
            setEditingId(null);
            setFormData({
              roomName: '',
              roomCode: '',
              capacity: '',
              type: 'Classroom',
              floor: '',
              facilities: '',
              isAvailable: true,
            });
          }}
        >
          {showForm ? '✕ Cancel' : '➕ Add Room'}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="card" style={{ marginBottom: '30px' }}>
          <div className="card-header">
            {editingId ? '✏️ Edit Room' : '➕ Add New Room'}
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Room Name *</label>
                <input
                  type="text"
                  name="roomName"
                  className="form-input"
                  placeholder="e.g., Lecture Hall A"
                  value={formData.roomName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Room Code *</label>
                <input
                  type="text"
                  name="roomCode"
                  className="form-input"
                  placeholder="e.g., LH-001"
                  value={formData.roomCode}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Capacity *</label>
                <input
                  type="number"
                  name="capacity"
                  className="form-input"
                  placeholder="e.g., 50"
                  value={formData.capacity}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Room Type</label>
                <select
                  name="type"
                  className="form-select"
                  value={formData.type}
                  onChange={handleInputChange}
                >
                  <option>Classroom</option>
                  <option>Lecture Hall</option>
                  <option>Lab</option>
                  <option>Seminar Room</option>
                  <option>Auditorium</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Floor</label>
                <input
                  type="text"
                  name="floor"
                  className="form-input"
                  placeholder="e.g., 2nd Floor"
                  value={formData.floor}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Facilities</label>
                <input
                  type="text"
                  className="form-input"
                  name="facilities"
                  placeholder="e.g., Projector, AC, WiFi"
                  value={formData.facilities}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  name="isAvailable"
                  checked={formData.isAvailable}
                  onChange={handleInputChange}
                />
                <span>Room is available for scheduling</span>
              </label>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn btn-primary">
                💾 {editingId ? 'Update Room' : 'Add Room'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setFormData({
                    roomName: '',
                    roomCode: '',
                    capacity: '',
                    type: 'Classroom',
                    floor: '',
                    facilities: '',
                    isAvailable: true,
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
          placeholder="🔍 Search by room name or code..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <span style={{ color: '#5f6368', padding: '10px 0' }}>
          Total Rooms: {filteredRooms.length}
        </span>
      </div>

      {/* Rooms Table */}
      {filteredRooms.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🏫</div>
          <div className="empty-state-title">No Rooms Found</div>
          <p>Start by adding your first room</p>
        </div>
      ) : (
        <div className="card">
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Room Name</th>
                  <th>Code</th>
                  <th>Capacity</th>
                  <th>Type</th>
                  <th>Floor</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredRooms.map((room) => (
                  <tr key={room.id}>
                    <td>{room.roomName}</td>
                    <td><span className="badge primary">{room.roomCode}</span></td>
                    <td>{room.capacity} seats</td>
                    <td>{room.type}</td>
                    <td>{room.floor}</td>
                    <td>
                      <span className={`badge ${room.isAvailable ? 'success' : 'warning'}`}>
                        {room.isAvailable ? '✅ Available' : '⏳ Unavailable'}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="table-action-btn edit"
                          onClick={() => handleEdit(room)}
                        >
                          ✏️ Edit
                        </button>
                        <button
                          className="table-action-btn delete"
                          onClick={() => handleDelete(room.id, room.roomName)}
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

export default RoomManagement;
