import React from 'react';
import './App.css';

const Header = () => {
  return (
    <header
      className="App-header"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        backgroundColor: '#282c34',
        color: 'white',
        boxShadow: '0 0.5px 1px rgba(0,0,0,0.1)',
      }}
    >
      <h1 style={{ margin: 0, fontSize: '20px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <span aria-hidden="true" style={{ fontSize: 18, lineHeight: 1 }}>
          🍴
        </span>
        <span aria-hidden="true" style={{ fontSize: 18, lineHeight: 1 }}>
          🍽️
        </span>
        Restaurant Billing App
      </h1>
    </header>
  );
};


export default Header;

