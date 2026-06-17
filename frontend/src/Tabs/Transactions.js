import React, { useMemo, useState } from 'react';

const Transactions = () => {
  const [year, setYear] = useState('2026');
  const [month, setMonth] = useState('May');
  const [filterDateEnabled, setFilterDateEnabled] = useState(false);
  const [dateValue, setDateValue] = useState('');

  const [transactions] = useState([]);

  const monthYearText = useMemo(() => {
    return `${month} ${year}`;
  }, [month, year]);

  const clearFilter = () => {
    setFilterDateEnabled(false);
    setDateValue('');
  };

  return (
    <div style={{ width: 1350, maxWidth: 1350 }}>
      <div style={{ paddingTop: 10 }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#0b2a3a', marginBottom: 16 }}>
          Transaction History
        </div>

        {/* Filter bar */}
        <div
          style={{
            background: '#d7edf7',
            borderRadius: 14,
            padding: 14,
            boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
            border: '1px solid #bfe4f6',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 40 }}>
              <span style={{ fontSize: 18, color: '#0a5f86' }}>▦</span>
            </div>

            <div style={{ color: '#0a5f86', fontWeight: 800, whiteSpace: 'nowrap' }}>
              Select Month:
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                style={selectStyle}
              >
                <option value="2024">2024</option>
                <option value="2025">2025</option>
                <option value="2026">2026</option>
              </select>

              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                style={selectStyle}
              >
                {[
                  'January',
                  'February',
                  'March',
                  'April',
                  'May',
                  'June',
                  'July',
                  'August',
                  'September',
                  'October',
                  'November',
                  'December',
                ].map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>

              <button
                style={loadButtonStyle}
                type="button"
                onClick={() => {
                  // UI-only per requirements (table body stays empty)
                }}
              >
                📁 Load Transactions
              </button>
            </div>

            <div style={{ flex: 1 }} />

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ color: '#0a5f86', fontWeight: 800, whiteSpace: 'nowrap' }}>
                Filter Date:
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={filterDateEnabled}
                  onChange={(e) => setFilterDateEnabled(e.target.checked)}
                />
                <span style={{ color: filterDateEnabled ? '#0a5f86' : '#9aa9b3', fontWeight: 800 }}>
                  {filterDateEnabled ? 'ON' : 'OFF'}
                </span>
              </label>

              <div style={{ position: 'relative' }}>
                <input
                  type="date"
                  value={dateValue}
                  onChange={(e) => setDateValue(e.target.value)}
                  disabled={!filterDateEnabled}
                  placeholder="Select a date"
                  style={
                    filterDateEnabled
                      ? dateInputStyle
                      : { ...dateInputStyle, opacity: 0.6, cursor: 'not-allowed' }
                  }
                />
                <span
                  style={{
                    position: 'absolute',
                    right: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#0a5f86',
                    fontSize: 16,
                  }}
                >
                  📅
                </span>
              </div>

              <button style={clearButtonStyle} type="button" onClick={clearFilter}>
                ✕ Clear Filter
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div style={{ marginTop: 18 }}>
          <div
            style={{
              background: '#fff',
              borderRadius: 14,
              padding: 12,
              boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
              border: '1px solid #e6eef3',
            }}
          >
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#0b2a3a', color: '#fff' }}>
                  <th style={thStyle}>Transaction ID</th>
                  <th style={thStyle}>Date</th>
                  <th style={thStyle}>Time</th>
                  <th style={thStyle}>Table</th>
                  <th style={thStyle}>Items</th>
                  <th style={thStyle}>Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                {transactions.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{ height: 140, background: '#f2f5f7', borderTop: '1px solid #e6eef3' }} />
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary footer */}
        <div style={{ marginTop: 16 }}>
          <div
            style={{
              background: '#d7edf7',
              borderRadius: 14,
              padding: 16,
              boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
              border: '1px solid #bfe4f6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 14,
            }}
          >
            <div>
              <div style={{ fontWeight: 900, color: '#0b2a3a', fontSize: 18 }}>
                Total Transactions: {transactions.length}
              </div>
              <div style={{ color: '#7b8b95', marginTop: 4, fontSize: 13 }}>{monthYearText}</div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 900, color: '#0ea37c', fontSize: 22 }}>
                Total Amount: ₹0.00
              </div>
              <div style={{ color: '#7b8b95', marginTop: 4, fontSize: 13 }}> </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const selectStyle = {
  background: '#fff',
  border: '2px solid #0a9bd6',
  borderRadius: 10,
  padding: '10px 12px',
  fontWeight: 800,
  color: '#0b2a3a',
  outline: 'none',
};

const loadButtonStyle = {
  background: '#f57c00',
  border: 'none',
  color: '#fff',
  fontWeight: 900,
  borderRadius: 12,
  padding: '10px 14px',
  cursor: 'pointer',
  boxShadow: '0 6px 14px rgba(245,124,0,0.25)',
};

const dateInputStyle = {
  width: 220,
  background: '#fff',
  border: '2px solid #0a9bd6',
  borderRadius: 10,
  padding: '10px 40px 10px 12px',
  fontWeight: 700,
  color: '#0b2a3a',
  outline: 'none',
};

const clearButtonStyle = {
  background: '#f0c000',
  border: 'none',
  color: '#222',
  fontWeight: 900,
  borderRadius: 12,
  padding: '10px 14px',
  cursor: 'pointer',
  boxShadow: '0 6px 14px rgba(240,192,0,0.22)',
};

const thStyle = {
  padding: '14px 12px',
  textAlign: 'left',
  fontWeight: 900,
  fontSize: 14,
  borderBottom: '1px solid rgba(255,255,255,0.15)',
};

export default Transactions;

