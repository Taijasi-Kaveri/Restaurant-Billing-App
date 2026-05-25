import React, { useEffect, useMemo, useState } from 'react';

const ActionButton = ({ bg, icon, label }) => {
  return (
    <button
      type="button"
      style={{
        background: bg,
        border: 'none',
        color: '#fff',
        fontWeight: 900,
        borderRadius: 12,
        padding: '10px 12px',
        cursor: 'pointer',
        flex: '1 1 190px',
        height: 44,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        boxShadow: '0 6px 14px rgba(0,0,0,0.08)',
      }}
    >
      <span>{icon}</span>
      <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        {label}
      </span>
    </button>
  );
};

const thStyleLeft = {
  padding: '12px 12px',
  textAlign: 'left',
  fontWeight: 900,
  fontSize: 14,
  borderBottom: '1px solid rgba(255,255,255,0.15)',
};

const thStyleLeftWide = {
  ...thStyleLeft,
  width: '40%',
};

const thStyleSmall = {
  padding: '12px 10px',
  textAlign: 'left',
  fontWeight: 900,
  fontSize: 14,
  borderBottom: '1px solid rgba(255,255,255,0.15)',
};

const tdStyleLeft = {
  padding: '12px 12px',
  borderBottom: '1px solid #eef3f7',
};

const Table1 = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const billDate = useMemo(() => {
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const yyyy = now.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  }, [now]);

  const billTime = useMemo(() => {
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }, [now]);

  const menuItems = [
    { name: 'Biryani', price: 250.0 },
    { name: 'Paneer Tikka', price: 180.0 },
    { name: 'rabri', price: 200.0 },
  ];

  return (
    <div style={{ width: 1350, maxWidth: 1350 }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'stretch', marginTop: 6 }}>
        {/* LEFT PANEL */}
        <section style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              padding: 18,
              borderRadius: 14,
              background: '#fff',
              boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
              border: '1px solid #e6eef3',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
              <div
                style={{
                  fontWeight: 900,
                  color: '#0b2a3a',
                  fontSize: 20,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <span style={{ color: '#0ea37c', fontSize: 18 }}>📷</span> Select Menu Item
              </div>
              <div style={{ color: '#7b8b95', fontSize: 13 }}>Choose items to add to the bill</div>
            </div>

            <div
              style={{
                background: '#fff',
                borderRadius: 12,
                padding: 12,
                boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
                border: '1px solid #e6eef3',
              }}
            >
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#0b2a3a', color: '#fff' }}>
                    <th style={thStyleLeft}>Item</th>
                    <th style={thStyleLeft}>Price (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {menuItems.map((it) => (
                    <tr key={it.name} style={{ cursor: 'pointer' }}>
                      <td style={tdStyleLeft}>
                        <span style={{ fontWeight: 800, color: '#0b2a3a' }}>{it.name}</span>
                      </td>
                      <td style={tdStyleLeft}>{it.price.toFixed(2)}</td>
                    </tr>
                  ))}
                  <tr>
                    <td
                      colSpan={2}
                      style={{ height: 70, borderTop: '1px solid #eef3f7', background: '#fff' }}
                    />
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Item Details Card */}
            <div
              style={{
                marginTop: 14,
                background: '#ffe6d2',
                borderRadius: 12,
                padding: 14,
                border: '1px solid #ffd7bb',
              }}
            >
              <a
                href="#"
                style={{
                  display: 'block',
                  fontWeight: 900,
                  color: '#0a5f86',
                  textDecoration: 'none',
                  fontSize: 16,
                }}
              >
                📋 Item Details
              </a>

              <div style={{ marginTop: 10, color: '#0a5f86', fontWeight: 900, fontSize: 14, marginBottom: 8 }}>
                🔍 Search Item:
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ flex: 1, position: 'relative' }}>
                  <input
                    placeholder="Search..."
                    style={{
                      width: '100%',
                      height: 40,
                      borderRadius: 10,
                      border: '2px solid #0a9bd6',
                      padding: '0 40px 0 12px',
                      background: '#fff',
                      fontWeight: 800,
                      color: '#0b2a3a',
                      outline: 'none',
                    }}
                  />
                  <button
                    type="button"
                    style={{
                      position: 'absolute',
                      right: 8,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: 28,
                      height: 28,
                      borderRadius: 8,
                      border: 'none',
                      background: '#ffffff',
                      color: '#0a5f86',
                      fontWeight: 900,
                      cursor: 'pointer',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
                    }}
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div style={{ marginTop: 12, color: '#0a5f86', fontWeight: 900, fontSize: 14 }}>
                Additional Price (₹):
              </div>

              <input
                type="number"
                defaultValue={0}
                style={{
                  width: '100%',
                  marginTop: 8,
                  height: 40,
                  borderRadius: 10,
                  border: '2px solid #0a9bd6',
                  padding: '0 12px',
                  background: '#fff',
                  fontWeight: 800,
                  color: '#0b2a3a',
                  outline: 'none',
                }}
              />
            </div>
          </div>
        </section>

        {/* RIGHT PANEL */}
        <section style={{ flex: 1, minWidth: 0, maxHeight: 'calc(100vh - 80px)' }}>
          <div
            style={{
              padding: 18,
              borderRadius: 14,
              background: '#fff',
              boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
              border: '1px solid #e6eef3',
              height: '100%',
              overflowY: 'auto',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: 14,
                marginBottom: 10,
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div
                  style={{
                    fontWeight: 900,
                    color: '#0b2a3a',
                    fontSize: 20,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <span style={{ color: '#0ea37c', fontSize: 18 }}>📄</span> Current Bill
                </div>
                <div style={{ color: '#7b8b95', fontSize: 13 }}>Review and manage your billing items</div>
              </div>

              <div style={{ textAlign: 'right', color: '#0b2a3a', fontWeight: 900, fontSize: 14 }}>
                <div style={{ color: '#0ea37c' }}>📅 {billDate}</div>
                <div style={{ color: '#0ea37c', marginTop: 4 }}>🕐 {billTime}</div>
              </div>
            </div>

            <div
              style={{
                background: '#fff',
                borderRadius: 12,
                padding: 12,
                border: '1px solid #e6eef3',
                boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
              }}
            >
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#0b2a3a', color: '#fff' }}>
                    <th style={thStyleLeftWide}>Item Name</th>
                    <th style={thStyleSmall}>Base (₹)</th>
                    <th style={thStyleSmall}>Extra (₹)</th>
                    <th style={thStyleSmall}>Qty</th>
                    <th style={thStyleSmall}>Total (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td
                      colSpan={5}
                      style={{ height: 140, background: '#f2f5f7', borderTop: '1px solid #e6eef3' }}
                    />
                  </tr>
                </tbody>
              </table>
            </div>

            <div
              style={{
                marginTop: 14,
                background: '#e9f8ef',
                borderRadius: 12,
                padding: 14,
                border: '1px solid #cfeedd',
              }}
            >
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 900, color: '#0ea37c', fontSize: 22 }}>Grand Total: ₹0.00</div>
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
                <ActionButton bg="#1f9d55" icon="💾" label="Save & Print" />
                <ActionButton bg="#f57c00" icon="🖨️" label="Print Bill" />
                <ActionButton bg="#f57c00" icon="🖨️" label="🖨️ Kitchen Or..." />
                <ActionButton bg="#f0c000" icon="✕" label="Remove Item" />
                <ActionButton bg="#b30000" icon="🗑️" label="Clear Bill" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Table1;

