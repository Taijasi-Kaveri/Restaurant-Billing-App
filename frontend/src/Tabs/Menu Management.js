import React, { useState, useEffect } from 'react';
import { getAuthHeaders } from '../apiClient';

const MenuManagement = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/menu', { headers: { 'Accept': 'application/json', ...getAuthHeaders() } });
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      setMenuItems(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const addItem = async (e) => {
    e.preventDefault();
    if (!name || !price || !category) return;
    const newItem = { name, description, price: parseFloat(price), category };
    try {
      const response = await fetch('/api/menu', {
        method: 'POST',
headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify(newItem)
      });
      if (response.ok) {
        setName('');
        setDescription('');
        setPrice('');
        setCategory('');
        fetchMenu();
      }
    } catch (error) {
      setError('Failed to add item');
    }
  };

  if (loading) return <div className="text-center">Loading menu...</div>;
  if (error) return <div className="alert alert-danger">Error: {error}</div>;

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-lg-8">
          <h2 className="mb-4">Menu Items</h2>
          <div className="card shadow">
            <div className="card-body">
              <table className="table table-hover">
                <thead className="table-dark">
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Price</th>
                    <th>Category</th>
                  </tr>
                </thead>
                <tbody>
                  {menuItems.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center py-4">No items. Add some!</td>
                    </tr>
                  ) : (
                    menuItems.map(item => (
                      <tr key={item.id}>
                        <td>{item.id}</td>
                        <td><strong>{item.name}</strong></td>
                        <td>{item.description || '-'}</td>
                        <td><span className="badge bg-success">${item.price.toFixed(2)}</span></td>
                        <td><span className="badge bg-info">{item.category}</span></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card shadow">
            <div className="card-header">
              <h5>Add New Item</h5>
            </div>
            <div className="card-body">
              <form onSubmit={addItem}>
                <div className="mb-3">
                  <label className="form-label">Name *</label>
                  <input className="form-control" placeholder="Burger" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <input className="form-control" placeholder="Juicy beef patty..." value={description} onChange={(e) => setDescription(e.target.value)} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Price *</label>
                  <input type="number" step="0.01" className="form-control" placeholder="12.99" value={price} onChange={(e) => setPrice(e.target.value)} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Category *</label>
                  <input className="form-control" placeholder="Main Course" value={category} onChange={(e) => setCategory(e.target.value)} required />
                </div>
                <button type="submit" className="btn btn-primary w-100">Add Item</button>
              </form>
              {/* <div className="mt-3">
                <a href="/menu-sample.xlsx" download className="btn btn-success w-100">
                  📊 Download Excel Menu
                </a>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuManagement;

