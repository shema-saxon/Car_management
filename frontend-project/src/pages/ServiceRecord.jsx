import { useState } from 'react';
import './service-record.css';

const ServiceRecord = () => {
  const [records, setRecords] = useState([
    { id: 1, car: 'Toyota Camry (ABC123)', service: 'Oil Change', date: '2024-01-15', cost: '$49.99', mechanic: 'John Doe', status: 'Completed' },
    { id: 2, car: 'Honda Civic (XYZ789)', service: 'Brake Inspection', date: '2024-02-10', cost: '$79.99', mechanic: 'Jane Smith', status: 'Completed' },
    { id: 3, car: 'Ford F-150 (DEF456)', service: 'Tire Rotation', date: '2024-03-05', cost: '$29.99', mechanic: 'Mike Johnson', status: 'In Progress' },
    { id: 4, car: 'Tesla Model 3 (GHI789)', service: 'Engine Tune-up', date: '2024-03-20', cost: '$199.99', mechanic: 'Sarah Wilson', status: 'Completed' },
    { id: 5, car: 'Toyota Camry (ABC123)', service: 'Transmission Flush', date: '2024-04-12', cost: '$149.99', mechanic: 'John Doe', status: 'Completed' },
    { id: 6, car: 'Honda Civic (XYZ789)', service: 'AC Service', date: '2024-04-25', cost: '$89.99', mechanic: 'Jane Smith', status: 'Scheduled' },
  ]);

  const [dateFilter, setDateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [editRecord, setEditRecord] = useState({ car: '', service: '', date: '', cost: '', mechanic: '', status: 'Completed' });

  const filteredRecords = records.filter(record => {
    const matchesDate = !dateFilter || record.date.includes(dateFilter);
    const matchesStatus = statusFilter === 'all' || record.status === statusFilter;
    const matchesSearch = !search || 
      record.car.toLowerCase().includes(search.toLowerCase()) ||
      record.service.toLowerCase().includes(search.toLowerCase()) ||
      record.mechanic.toLowerCase().includes(search.toLowerCase());
    return matchesDate && matchesStatus && matchesSearch;
  });

  const statusOptions = ['all', 'Completed', 'In Progress', 'Scheduled'];

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this service record?')) {
      setRecords(records.filter(record => record.id !== id));
    }
  };

  const handleEdit = (record) => {
    setEditRecord({ car: record.car, service: record.service, date: record.date, cost: record.cost.replace('$', ''), mechanic: record.mechanic, status: record.status });
    setEditingRecord(record);
    setShowModal(true);
  };

  const handleUpdateRecord = (e) => {
    e.preventDefault();
    const updatedCost = `$${parseFloat(editRecord.cost).toFixed(2)}`;
    setRecords(records.map(r => r.id === editingRecord.id 
      ? { ...r, car: editRecord.car, service: editRecord.service, date: editRecord.date, cost: updatedCost, mechanic: editRecord.mechanic, status: editRecord.status }
      : r
    ));
    setShowModal(false);
    setEditingRecord(null);
    setEditRecord({ car: '', service: '', date: '', cost: '', mechanic: '', status: 'Completed' });
  };

  const totalRevenue = records
    .filter(r => r.status === 'Completed')
    .reduce((sum, r) => sum + parseFloat(r.cost.replace('$', '').trim()), 0)
    .toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  return (
    <div className="service-record-dashboard">
      <div className="record-hero">
        <h1 className="record-title">Service History</h1>
        <p className="record-subtitle">Complete maintenance records for all vehicles</p>
        
        <div className="stats-record">
          <div className="stat-record-card">
            <span className="stat-icon-record">📊</span>
            <div className="stat-number-record">{records.length}</div>
            <div className="stat-label-record">Total Records</div>
          </div>
          <div className="stat-record-card">
            <span className="stat-icon-record">💰</span>
            <div className="stat-number-record">{totalRevenue}</div>
            <div className="stat-label-record">Revenue YTD</div>
          </div>
          <div className="stat-record-card">
            <span className="stat-icon-record">🔧</span>
            <div className="stat-number-record">6</div>
            <div className="stat-label-record">This Month</div>
          </div>
          <div className="stat-record-card">
            <span className="stat-icon-record">👥</span>
            <div className="stat-number-record">4</div>
            <div className="stat-label-record">Mechanics</div>
          </div>
        </div>
      </div>

      <div className="filters-record">
        <div className="search-container-record">
          <input
            className="search-input-record"
            type="text"
            placeholder="Search records..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-date-range">
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="date-filter-btn"
          />
          <div className="status-filter-buttons">
            {statusOptions.map(status => (
              <button
                key={status}
                className={`date-filter-btn ${statusFilter === status ? 'active' : ''}`}
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="table-container-record">
        <table className="record-table">
          <thead className="record-thead">
            <tr>
              <th className="record-th">ID</th>
              <th className="record-th">Vehicle</th>
              <th className="record-th">Service</th>
              <th className="record-th">Date</th>
              <th className="record-th">Cost</th>
              <th className="record-th">Status</th>
              <th className="record-th">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.map((record) => (
              <tr key={record.id} className="record-tr">
                <td className="record-td font-bold">{record.id}</td>
                <td className="record-td">
                  <div className="font-semibold">{record.car.split(' (')[0]}</div>
                  {/* Hano Regex yakosowe kugira ngo ifate Plate Number neza */}
                  <span className="license-badge">
                    {record.car.match(/\((.*?)\)/)?.[1] || 'N/A'}
                  </span>
                </td>
                <td className="record-td">{record.service}</td>
                <td className="record-td">{record.date}</td>
                <td className="record-td text-emerald-600 font-bold">{record.cost}</td>
                <td className="record-td">
                  <span className={`record-status status-${record.status.replace(/\s+/g, '-').toLowerCase()}`}>
                    {record.status}
                  </span>
                </td>
                <td className="record-td">
                  <div className="flex gap-2">
                    <button className="action-btn action-edit" onClick={() => handleEdit(record)}>Edit</button>
                    <button className="action-btn action-delete" onClick={() => handleDelete(record.id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ServiceRecord;