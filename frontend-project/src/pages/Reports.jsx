import { useState } from 'react';
import './reports.css';

const Reports = () => {
  const [activeTab, setActiveTab] = useState('daily');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });

  const stats = {
    daily: {
      revenue: 2847.45,
      services: 12,
      customers: 8,
      avgTicket: 237.29
    },
    weekly: { // Naongezemo 'weekly' kugira ngo idacrasha
      revenue: 18450.00,
      services: 54,
      customers: 42,
      avgTicket: 341.66
    },
    monthly: {
      revenue: 45230.89,
      services: 189,
      customers: 124,
      avgTicket: 239.32
    },
    yearly: {
      revenue: 542389.23,
      services: 2345,
      customers: 1567,
      avgTicket: 231.41
    }
  };

  // Ubu buryo burinda kosa niba tab idafite amakuru
  const currentStats = stats[activeTab] || stats['daily'];

  const generateReport = () => {
    alert(`Generating ${activeTab} report for ${dateRange.start} to ${dateRange.end}`);
  };

  return (
    <div className="reports-dashboard">
      {/* Hero */}
      <div className="reports-hero">
        <h1 className="reports-title">Analytics Dashboard</h1>
        <p className="reports-subtitle">Real-time business insights with comprehensive reporting</p>
      </div>

      {/* KPI Cards */}
      <div className="reports-grid">
        <div className="report-card">
          <span className="report-icon">💰</span>
          <div className="report-title-card">Revenue</div>
          <div className="report-number">${currentStats.revenue.toLocaleString()}</div>
          <div className="report-change text-green-500">+12.4%</div>
        </div>
        <div className="report-card">
          <span className="report-icon">🔧</span>
          <div className="report-title-card">Services</div>
          <div className="report-number">{currentStats.services}</div>
          <div className="report-change text-blue-500">+8 since last {activeTab}</div>
        </div>
        <div className="report-card">
          <span className="report-icon">👥</span>
          <div className="report-title-card">Customers</div>
          <div className="report-number">{currentStats.customers}</div>
          <div className="report-change text-emerald-500">+3 new</div>
        </div>
        <div className="report-card">
          <span className="report-icon">📈</span>
          <div className="report-title-card">Avg Ticket</div>
          <div className="report-number">${currentStats.avgTicket.toFixed(2)}</div>
          <div className="report-change text-purple-500">Stable</div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="filters-reports">
        <div className="tab-group-reports">
          {Object.keys(stats).map(tab => (
            <button
              key={tab}
              className={`filter-btn-report ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
        
        <div className="date-picker-group">
          <input 
            type="date" 
            value={dateRange.start}
            onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
            className="date-input"
          />
          <span className="text-slate-400">to</span>
          <input 
            type="date" 
            value={dateRange.end}
            onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
            className="date-input"
          />
          <button className="generate-btn" onClick={generateReport}>
            Generate
          </button>
        </div>
      </div>

      {/* Charts Placeholder */}
      <div className="summary-section">
        <div className="summary-card">
          <div className="chart-placeholder">
             <div className="h-48 flex items-end justify-around gap-2 px-4">
                {/* Agashushanyo k'imbonerahamwe yoroheje (CSS bar chart) */}
                <div className="bg-emerald-500 w-full rounded-t" style={{height: '40%'}}></div>
                <div className="bg-emerald-500 w-full rounded-t" style={{height: '70%'}}></div>
                <div className="bg-emerald-600 w-full rounded-t" style={{height: '55%'}}></div>
                <div className="bg-emerald-400 w-full rounded-t" style={{height: '90%'}}></div>
             </div>
             <h3 className="mt-4 font-bold text-white">Revenue Trend</h3>
          </div>
        </div>
        <div className="summary-card">
            <div className="chart-placeholder">
                <div className="relative h-40 w-40 mx-auto rounded-full border-8 border-emerald-500 flex items-center justify-center">
                    <span className="text-white font-bold">Top: Oil Change</span>
                </div>
                <h3 className="mt-4 font-bold text-white">Service Breakdown</h3>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;