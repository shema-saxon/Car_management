import { useState } from 'react';
import './services.css'; 
const ServicesPage = () => {
  const [services, setServices] = useState([
    { id: 1, name: 'Oil Change', price: '$49.99', category: 'Maintenance', duration: '30min', description: 'Standard synthetic oil change with filter replacement', image: '🛢️' },
    { id: 2, name: 'Brake Inspection', price: '$79.99', category: 'Safety', duration: '45min', description: 'Complete brake system inspection and report', image: '🛑' },
    { id: 3, name: 'Tire Rotation', price: '$29.99', category: 'Maintenance', duration: '20min', description: 'Four tire rotation for even wear', image: '🔄' },
    { id: 4, name: 'Engine Tune-up', price: '$199.99', category: 'Engine', duration: '2h', description: 'Comprehensive engine diagnostics and tune-up', image: '⚙️' },
    { id: 5, name: 'Transmission Flush', price: '$149.99', category: 'Transmission', duration: '1h 30min', description: 'Complete transmission fluid flush and filter', image: '🔧' },
    { id: 6, name: 'AC Service', price: '$89.99', category: 'Comfort', duration: '40min', description: 'Air conditioning recharge and inspection', image: '❄️' },
  ]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showBookModal, setShowBookModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(search.toLowerCase()) ||
                          service.description.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || service.category.toLowerCase() === filter;
    return matchesSearch && matchesFilter;
  });

  const categories = ['all', 'Maintenance', 'Safety', 'Engine', 'Transmission', 'Comfort'];

  const bookService = (service) => {
    setSelectedService(service);
    setShowBookModal(true);
  };

  return (
    <div className="services-container">
      {/* Hero */}
      <div className="hero-section">
        <h1 className="hero-title">Our Services</h1>
        <p className="hero-description">
          Comprehensive automotive care from certified mechanics using state-of-the-art equipment
        </p>
        <div className="stats-dark-grid">
          <div className="stat-dark-card">
            <span className="stat-icon-dark">⭐</span>
            <div className="stat-number-dark">4.9</div>
            <div className="stat-label-dark">Customer Rating</div>
          </div>
          <div className="stat-dark-card">
            <span className="stat-icon-dark">⚡</span>
            <div className="stat-number-dark">24h</div>
            <div className="stat-label-dark">Express Service</div>
          </div>
          <div className="stat-dark-card">
            <span className="stat-icon-dark">🛡️</span>
            <div className="stat-number-dark">100%</div>
            <div className="stat-label-dark">Warranty</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-dark">
        <div className="search-dark-container">
          <svg className="search-dark-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            className="search-dark-input"
            type="text"
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="filters-btn-group">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn-dark ${filter === cat.toLowerCase() ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="services-dark-grid">
        {filteredServices.map((service) => (
          <div key={service.id} className="service-dark-card group">
            <div className="service-image-dark">
              <span className="service-emoji-dark">{service.image}</span>
            </div>
            <div className="service-content-dark">
              <span className={`service-category-dark service-category-${service.category.toLowerCase()}`}>
                {service.category}
              </span>
              <h3 className="service-title-dark">{service.name}</h3>
              <div className="service-price-dark">{service.price}</div>
              <div className="service-duration-dark">
                <span className="duration-icon-dark">⏱</span>
                {service.duration}
              </div>
              <p className="service-desc-dark">{service.description}</p>
              <button
                onClick={() => bookService(service)}
                className="service-book-btn"
              >
                Book Service
              </button>
            </div>
          </div>
        ))}
        {filteredServices.length === 0 && (
          <div className="empty-services-dark">
            <span className="empty-emoji-dark">🔧</span>
            <h3 className="empty-title-dark">No services match</h3>
            <p className="empty-desc-dark">Try adjusting your search or filter</p>
            <button 
              onClick={() => { setSearch(''); setFilter('all'); }}
              className="empty-cta-dark"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      {/* Modal - reuse Tailwind for now */}
      {showBookModal && selectedService && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          {/* Modal content unchanged */}
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full mx-4 max-h-[90vh] overflow-y-auto">
            {/* ... existing modal ... */}
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicesPage;
