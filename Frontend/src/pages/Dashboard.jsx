import { useEffect, useState } from 'react';
import { getBooks } from '../api/bookApi';
import { getTasks } from '../api/taskApi';

const Dashboard = () => {
  const [stats, setStats] = useState({ booksCount: 0, tasksCount: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Use Promise.all to fetch both datasets concurrently
        const [booksRes, tasksRes] = await Promise.all([getBooks(), getTasks()]);
        
        // Ensure you are accessing the data correctly. 
        // If your API returns the list directly, use booksRes.data. 
        // Adjust based on your actual API response structure.
        setStats({
          booksCount: booksRes.data ? booksRes.data.length : 0,
          tasksCount: tasksRes.data ? tasksRes.data.length : 0
        });
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 gap-4">
        <div className="p-6 bg-white shadow rounded">Total Books: {stats.booksCount}</div>
        <div className="p-6 bg-white shadow rounded">Active Tasks: {stats.tasksCount}</div>
      </div>
    </div>
  );
};

export default Dashboard;