import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AnalyticsPanel = () => {
  const [analytics, setAnalytics] = useState({
    messageCount: 0,
    customerCount: 0,
    avgResponseTime: '0min'
  });
  const [debug, setDebug] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/analytics', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        });
        setAnalytics(res.data);
      } catch (err) {
        console.error('Fetch analytics error:', err);
      }
    };

    const fetchDebug = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/analytics/debug', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        });
        setDebug(res.data);
        console.log('Debug info:', res.data);
      } catch (err) {
        console.error('Fetch debug error:', err);
      }
    };

    fetchAnalytics();
    fetchDebug();
  }, []);

  return (
    <div className="absolute top-0 right-0 w-1/4 h-full bg-white border-l p-4 overflow-y-auto">
      <h2 className="text-lg mb-4 font-bold">Analytics</h2>
      <div className="space-y-2">
        <p><span className="font-semibold">Message count:</span> {analytics.messageCount}</p>
        <p><span className="font-semibold">Customer count:</span> {analytics.customerCount}</p>
        <p><span className="font-semibold">Average response time:</span> {analytics.avgResponseTime}</p>
      </div>
      
      {debug && (
        <div className="mt-6 p-3 bg-yellow-50 border border-yellow-200 rounded">
          <h3 className="font-bold text-sm mb-2">Debug Info</h3>
          <p className="text-sm">Total Customers: {debug.totalCustomers}</p>
          <p className="text-sm">Total Messages: {debug.totalMessages}</p>
          <p className="text-sm text-red-600">Orphaned Messages: {debug.orphanedMessages}</p>
          {debug.orphanedMessages > 0 && (
            <p className="text-xs mt-2 text-red-600">
              ⚠️ You have messages without customers. This is why your chat list is empty.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default AnalyticsPanel;