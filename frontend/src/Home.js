import React, { useState } from 'react';
import MenuManagement from './Tabs/Menu Management';
import NewTable from './Tabs/New Table';
import Transactions from './Tabs/Transactions';
import './App.css';
import './Home.css';


const Home = () => {
  const [activeTab, setActiveTab] = useState('menu');

  const tabs = [
    { id: 'menu', label: 'Menu Management', icon: 'grid' },
    { id: 'transactions', label: 'Transactions', icon: 'chart' },
    { id: 'table', label: 'Table 1', icon: 'circle' },
    { id: 'new', label: '+ New Table', icon: 'plus' },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'menu':
        return <MenuManagement />;
      case 'table':
        return <NewTable />;
      case 'transactions':
        return <Transactions />;
      case 'new':
        return <NewTable />;
      default:
        return <MenuManagement />;
    }
  };

  return (
    <div className="HomePage">
      <div className="TopTabs">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              className={isActive ? 'TopTab active' : 'TopTab'}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="TopTabIcon">
                {tab.icon === 'grid'
                  ? '▦'
                  : tab.icon === 'chart'
                    ? '▤'
                    : tab.icon === 'circle'
                      ? '◍'
                      : '+'}
              </span>
              <span className="TopTabLabel">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="HomeContent">{renderTabContent()}</div>
    </div>
  );
};

export default Home;

