import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CustomerList = ({ onSelect }) => {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const token = localStorage.getItem('token');
        console.log('Token exists:', !!token);
        
        const res = await axios.get('http://localhost:5000/api/customers', {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        console.log('Fetched customers:', res.data);
        console.log('Number of customers:', res.data.length);
        setCustomers(res.data);
      } catch (err) {
        console.error('Fetch customers error:', err);
        console.error('Error details:', err.response?.data || err.message);
        
        // If 401 error, user needs to login
        if (err.response?.status === 401) {
          console.error('❌ Not authenticated! Please login at /login');
        }
      }
    };
    fetchCustomers();
    
    // Refresh every 5 seconds to show new customers
    const interval = setInterval(fetchCustomers, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <ul className="overflow-y-auto h-full">
      {customers.map((customer) => (
        <li
          key={customer._id}
          onClick={() => onSelect(customer)}
          className="p-4 border-b cursor-pointer hover:bg-gray-100"
        >
          <div>{customer.phoneNumber}</div>
          <div className="text-sm text-gray-500">{customer.name || 'Unknown'}</div>
        </li>
      ))}
    </ul>
  );
};

export default CustomerList;