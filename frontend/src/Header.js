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
      <h1 style={{ margin: 0, fontSize: '20px' }}>Restaurant Billing App</h1>
    </header>
  );
};


export default Header;

