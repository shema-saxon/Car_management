import { useState } from 'react';
import './payment.css';

const Payment = () => {
  const [payments, setPayments] = useState([
    { id: 1, car: 'Toyota Camry (ABC123)', service: 'Oil Change', amount: '$49.99', date: '2024-01-15', status: 'Paid', method: 'Card' },
    { id: 2, car: 'Honda Civic (XYZ789)', service: 'Brake Inspection', amount: '$79.99', date: '2024-02-10', status: 'Paid', method: 'Cash' },
    { id: 3, car: 'Ford F-150 (DEF456)', service: 'Tire Rotation', amount: '$29.99', date: '2024-03-05', status: 'Pending', method: '' },
    { id: 4, car: 'Tesla Model 3 (GHI789)', service: 'Engine Tune-up', amount: '$199.99', date: '2024-03-20', status: 'Paid', method: 'Card' },
    { id: 5, car: 'Toyota Camry (ABC123)', service: 'Transmission Flush', amount: '$149.99', date: '2024-04-12', status: 'Paid', method: 'Bank Transfer' },
  ]);

  const [quickPay, setQuickPay] = useState({ serviceId: '', amount: '', method: 'card' });
  const [editingPayment, setEditingPayment] = useState(null);
  const [editPayment, setEditPayment] = useState({ car: '', service: '', amount: '', date: '', status: 'Paid', method: '' });

  const handleQuickPay = (e) => {
    e.preventDefault();
    if (!quickPay.serviceId || !quickPay.amount) return alert("Please fill all fields");
    
    // Logic yo kongeramo payment nshya (Urugero)
    const newPayment = {
      id: payments.length + 1,
      car: `Service #${quickPay.serviceId}`,
      service: 'Manual Entry',
      amount: `$${parseFloat(quickPay.amount).toFixed(2)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'Paid',
      method: quickPay.method
    };
    
    setPayments([newPayment, ...payments]);
    setQuickPay({ serviceId: '', amount: '', method: 'card' });
  };

  // Logic yo kubara neza pending no gukusanya (Collection)
  const totalPending = payments
    .filter(p => p.status === 'Pending')
    .reduce((sum, p) => sum + parseFloat(p.amount.replace('$', '')), 0);

  const handleDeletePayment = (id) => {
    if (window.confirm('Are you sure you want to delete this payment?')) {
      setPayments(payments.filter(p => p.id !== id));
    }
  };

  const handleEditPayment = (payment) => {
    setEditPayment({ 
      car: payment.car, 
      service: payment.service, 
      amount: payment.amount.replace('$', ''), 
      date: payment.date, 
      status: payment.status, 
      method: payment.method 
    });
    setEditingPayment(payment);
  };

  const handleUpdatePayment = (e) => {
    e.preventDefault();
    const updatedAmount = `$${parseFloat(editPayment.amount).toFixed(2)}`;
    setPayments(payments.map(p => p.id === editingPayment.id 
      ? { ...p, car: editPayment.car, service: editPayment.service, amount: updatedAmount, date: editPayment.date, status: editPayment.status, method: editPayment.method }
      : p
    ));
    setEditingPayment(null);
  };

  const totalPaid = payments
    .filter(p => p.status === 'Paid')
    .reduce((sum, p) => sum + parseFloat(p.amount.replace('$', '')), 0);

  return (
    <div className="payment-dashboard">
      <div className="payment-hero">
        <h1 className="payment-title">Payment Gateway</h1>
        <p className="payment-subtitle">Manage transactions and process customer payments securely</p>
        
        <div className="stats-payment">
          <div className="stat-payment-card">
            <span className="stat-icon-payment">💰</span>
            <div className="stat-number-payment">${totalPaid.toLocaleString()}</div>
            <div className="stat-label-payment">Total Revenue</div>
          </div>
          <div className="stat-payment-card">
            <span className="stat-icon-payment">⏳</span>
            <div className="stat-number-payment" style={{color: '#ef4444'}}>${totalPending.toLocaleString()}</div>
            <div className="stat-label-payment">Outstanding Balance</div>
          </div>
          <div className="stat-payment-card">
            <span className="stat-icon-payment">🛡️</span>
            <div className="stat-number-payment">Secure</div>
            <div className="stat-label-payment">Verified Encrypted</div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {editingPayment && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>Edit Payment</h3>
            <form onSubmit={handleUpdatePayment}>
              <input value={editPayment.car} onChange={(e) => setEditPayment({...editPayment, car: e.target.value})} placeholder="Car" />
              <input value={editPayment.service} onChange={(e) => setEditPayment({...editPayment, service: e.target.value})} placeholder="Service" />
              <input value={editPayment.amount} onChange={(e) => setEditPayment({...editPayment, amount: e.target.value})} placeholder="Amount" type="number" />
              <input value={editPayment.date} onChange={(e) => setEditPayment({...editPayment, date: e.target.value})} placeholder="Date" type="date" />
              <select value={editPayment.status} onChange={(e) => setEditPayment({...editPayment, status: e.target.value})}>
                <option>Paid</option>
                <option>Pending</option>
              </select>
              <input value={editPayment.method} onChange={(e) => setEditPayment({...editPayment, method: e.target.value})} placeholder="Method" />
              <div>
                <button type="submit">Update</button>
                <button type="button" onClick={() => setEditingPayment(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="payment-main-content">
        <div className="quick-pay-section">
          <h2 className="quick-pay-title">Process Payment</h2>
          <form onSubmit={handleQuickPay} className="quick-pay-form">
            <div className="form-group-pay">
              <label className="form-label-pay">Service/Invoice ID</label>
              <input
                type="text"
                placeholder="e.g. 456"
                value={quickPay.serviceId}
                onChange={(e) => setQuickPay({...quickPay, serviceId: e.target.value})}
                className="form-input-pay"
              />
            </div>
            <div className="form-group-pay">
              <label className="form-label-pay">Amount ($)</label>
              <input
                type="number"
                placeholder="0.00"
                value={quickPay.amount}
                onChange={(e) => setQuickPay({...quickPay, amount: e.target.value})}
                className="form-input-pay"
              />
            </div>
            <div className="form-group-pay">
              <label className="form-label-pay">Payment Method</label>
              <select
                value={quickPay.method}
                onChange={(e) => setQuickPay({...quickPay, method: e.target.value})}
                className="form-input-pay"
              >
                <option value="card">Credit Card</option>
                <option value="cash">Cash</option>
                <option value="transfer">Bank Transfer</option>
              </select>
            </div>
            <button type="submit" className="btn-pay-now">Confirm & Process</button>
          </form>
        </div>

        <div className="table-container-payment">
          <h2 className="table-header-title">Transaction History</h2>
          <div className="table-scroll">
            <table className="payment-table">
              <thead className="payment-thead">
                <tr>
                  <th className="payment-th text-left">Ref</th>
                  <th className="payment-th text-left">Vehicle</th>
                  <th className="payment-th text-right">Amount</th>
                  <th className="payment-th text-center">Status</th>
                  <th className="payment-th text-center">Method</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => (
                  <tr key={payment.id} className="payment-tr">
                    <td className="payment-td font-mono">#{payment.id}</td>
                    <td className="payment-td">
                       <div className="font-bold">{payment.car.split(' (')[0]}</div>
                       <div className="text-xs text-slate-500">{payment.date}</div>
                    </td>
                    <td className="payment-td text-right font-bold text-slate-800">{payment.amount}</td>
                    <td className="payment-td text-center">
                      <span className={`payment-status status-${payment.status.toLowerCase()}`}>
                        {payment.status}
                      </span>
                    </td>
                    <td className="payment-td text-center">
                      <span className="method-badge">{payment.method || 'N/A'}</span>
                    </td>
                    <td className="payment-td">
                      <button className="action-btn action-edit" onClick={() => handleEditPayment(payment)}>Edit</button>
                      <button className="action-btn action-delete" onClick={() => handleDeletePayment(payment.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;