import React, { useState, useEffect } from 'react';
import CustomerList from '../components/CustomerList';
import ChatWindow from '../components/ChatWindow';
import AnalyticsPanel from '../components/AnalyticsPanel';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Check token in useEffect
  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/login');
    } else {
      setIsLoading(false);
    }
  }, [navigate]);

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar like WhatsApp Web */}
      <div className="w-1/4 bg-white border-r">
        <div className="p-4 flex justify-between">
          <h1 className="text-xl">Chats</h1>
          <button onClick={() => setShowAnalytics(!showAnalytics)} className="bg-blue-500 text-white p-1 rounded">
            {showAnalytics ? 'Hide Analytics' : 'Show Analytics'}
          </button>
        </div>
        <CustomerList onSelect={setSelectedCustomer} />
      </div>
      {/* Main Chat Area */}
      <div className="w-3/4 flex flex-col">
        {selectedCustomer ? (
          <>
            <ChatWindow customerId={selectedCustomer._id} />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">Select a chat</div>
        )}
      </div>
      {/* Analytics Panel (overlay or side) */}
      {showAnalytics && <AnalyticsPanel />}
    </div>
  );
};

export default Dashboard;