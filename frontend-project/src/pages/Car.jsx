import { useState } from 'react';
import './car.css';

const Car = () => {
  const [cars, setCars] = useState([
    { id: 1, make: 'Toyota', model: 'Camry', year: 2020, license: 'ABC123', status: 'Active' },
    { id: 2, make: 'Honda', model: 'Civic', year: 2019, license: 'XYZ789', status: 'Active' },
    { id: 3, make: 'Ford', model: 'F-150', year: 2021, license: 'DEF456', status: 'Maintenance' },
    { id: 4, make: 'Tesla', model: 'Model 3', year: 2022, license: 'GHI789', status: 'Active' },
  ]);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  const [editCar, setEditCar] = useState({ make: '', model: '', year: '', license: '' });
  const [newCar, setNewCar] = useState({ make: '', model: '', year: '', license: '' });

  const filteredCars = cars.filter(car => 
    car.make.toLowerCase().includes(search.toLowerCase()) ||
    car.model.toLowerCase().includes(search.toLowerCase()) ||
    car.license.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this vehicle?')) {
      setCars(cars.filter(car => car.id !== id));
    }
  };

  const handleEdit = (car) => {
    setEditCar({ make: car.make, model: car.model, year: car.year, license: car.license });
    setEditingCar(car);
    setShowModal(true);
  };

  const handleUpdateCar = (e) => {
    e.preventDefault();
    setCars(cars.map(c => c.id === editingCar.id 
      ? { ...c, make: editCar.make, model: editCar.model, year: editCar.year, license: editCar.license }
      : c
    ));
    setShowModal(false);
    setEditingCar(null);
    setEditCar({ make: '', model: '', year: '', license: '' });
  };

  const handleAddCar = (e) => {
    e.preventDefault();
    const car = {
      id: cars.length + 1,
      ...newCar,
      status: 'Active'
    };
    setCars([...cars, car]);
    setNewCar({ make: '', model: '', year: '', license: '' });
    setShowModal(false);
  };

  return (
    <div className="car-dashboard">
      {/* Hero Header */}
      <div className="car-hero">
        <h1 className="car-title">Vehicle Fleet</h1>
        <p className="car-subtitle">Manage your entire vehicle inventory with complete oversight</p>
        
        {/* Stats */}
        <div className="stats-fleet">
          <div className="stat-fleet-card">
            <span className="stat-icon-fleet">🚗</span>
            <div className="stat-number-fleet">24</div>
            <div className="stat-label-fleet">Total Vehicles</div>
          </div>
          <div className="stat-fleet-card">
            <span className="stat-icon-fleet">✅</span>
            <div className="stat-number-fleet">22</div>
            <div className="stat-label-fleet">Active</div>
          </div>
          <div className="stat-fleet-card">
            <span className="stat-icon-fleet">🔧</span>
            <div className="stat-number-fleet">2</div>
            <div className="stat-label-fleet">Maintenance</div>
          </div>
        </div>
      </div>

      {/* Search & Actions */}
      <div className="search-actions">
        <div className="search-container-car">
          <svg className="search-icon-car" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            className="search-input-car"
            type="text"
            placeholder="Search vehicles by make, model, or license..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button
          className="btn-add-car"
          onClick={() => setShowModal(true)}
        >
          + Add New Vehicle
        </button>
      </div>

      {/* Table */}
      <div className="table-container-car">
        <div className="table-scroll">
          <table className="fleet-table">
            <thead className="fleet-thead">
              <tr>
                <th className="fleet-th">ID</th>
                <th className="fleet-th">Make</th>
                <th className="fleet-th">Model</th>
                <th className="fleet-th">Year</th>
                <th className="fleet-th">License</th>
                <th className="fleet-th">Status</th>
                <th className="fleet-th">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCars.map((car) => (
                <tr key={car.id} className="fleet-tr">
                  <td className="fleet-td fleet-td-id">{car.id}</td>
                  <td className="fleet-td">{car.make}</td>
                  <td className="fleet-td">{car.model}</td>
                  <td className="fleet-td">{car.year}</td>
                  <td className="fleet-td"><span className="license-badge">{car.license}</span></td>
                  <td className="fleet-td">
                    <span className={`status-badge status-${car.status.toLowerCase()}`}>
                      {car.status}
                    </span>
                  </td>
                  <td className="fleet-td">
                    <button className="action-btn action-edit" onClick={() => handleEdit(car)}>Edit</button>
                    <button className="action-btn action-delete" onClick={() => handleDelete(car.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredCars.length === 0 && (
          <div className="empty-fleet">
            <span className="empty-emoji">🚗</span>
            <h3 className="empty-title">No vehicles found</h3>
            <p className="empty-subtitle">Try adjusting your search terms</p>
            <button className="empty-cta" onClick={() => setShowModal(true)}>
              Add First Vehicle
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-fleet">
          <div className="modal-card">
            <div className="modal-header">
              <h2 className="modal-title">{editingCar ? 'Edit Vehicle' : 'Add New Vehicle'}</h2>
              <p className="modal-subtitle">{editingCar ? 'Update vehicle details' : 'Enter vehicle details'}</p>
            </div>
            <form onSubmit={editingCar ? handleUpdateCar : handleAddCar} className="modal-body">
              <div className="form-group-fleet">
                <label className="form-label-fleet">Make</label>
                <input
                  name="make"
                  value={(editingCar ? editCar : newCar).make}
                  onChange={(e) => {
                    if (editingCar) {
                      setEditCar({...editCar, make: e.target.value});
                    } else {
                      setNewCar({...newCar, make: e.target.value});
                    }
                  }}
                  className="form-input-fleet"
                  required
                />
              </div>
              <div className="form-group-fleet">
                <label className="form-label-fleet">Model</label>
                <input
                  name="model"
                  value={(editingCar ? editCar : newCar).model}
                  onChange={(e) => {
                    if (editingCar) {
                      setEditCar({...editCar, model: e.target.value});
                    } else {
                      setNewCar({...newCar, model: e.target.value});
                    }
                  }}
                  className="form-input-fleet"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="form-group-fleet">
                  <label className="form-label-fleet">Year</label>
                  <input
                    type="number"
                    name="year"
                    value={(editingCar ? editCar : newCar).year}
                    onChange={(e) => {
                      if (editingCar) {
                        setEditCar({...editCar, year: e.target.value});
                      } else {
                        setNewCar({...newCar, year: e.target.value});
                      }
                    }}
                    className="form-input-fleet"
                    required
                  />
                </div>
                <div className="form-group-fleet">
                  <label className="form-label-fleet">License</label>
                  <input
                    name="license"
                    value={(editingCar ? editCar : newCar).license}
                    onChange={(e) => {
                      if (editingCar) {
                        setEditCar({...editCar, license: e.target.value});
                      } else {
                        setNewCar({...newCar, license: e.target.value});
                      }
                    }}
                    className="form-input-fleet"
                    required
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="modal-btn-cancel" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className={editingCar ? "modal-btn-update" : "modal-btn-add"}>
                  {editingCar ? 'Update Vehicle' : 'Add Vehicle'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Car;
