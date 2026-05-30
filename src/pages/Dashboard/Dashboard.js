import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { FiMail, FiMessageSquare, FiUsers, FiClock } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const StatsCard = ({ title, value, icon, color, trend }) => (
  <motion.div 
    whileHover={{ y: -5 }} 
    className="glass-panel p-6 rounded-2xl"
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-500 dark:text-gray-400 text-sm">{title}</p>
        <p className="text-3xl font-bold mt-2 dark:text-white">{value}</p>
      </div>
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${color}`}>
        {icon}
      </div>
    </div>
    {trend && (
      <p className="text-green-500 text-sm mt-3">{trend}</p>
    )}
  </motion.div>
);

const Dashboard = () => {
  const { stats, activities } = useAppContext();

  const statCards = [
    { title: 'Total Emails', value: stats.totalEmails.toLocaleString(), icon: <FiMail className="w-7 h-7" />, color: 'bg-blue-500/20 text-blue-500', trend: '+12% this week' },
    { title: 'AI Replies', value: stats.aiReplies.toLocaleString(), icon: <FiMessageSquare className="w-7 h-7" />, color: 'bg-purple-500/20 text-purple-500', trend: '+8% this week' },
    { title: 'Active Clients', value: stats.activeClients, icon: <FiUsers className="w-7 h-7" />, color: 'bg-green-500/20 text-green-500', trend: '+3 this week' },
    { title: 'Pending Follow-ups', value: stats.pendingFollowUps, icon: <FiClock className="w-7 h-7" />, color: 'bg-orange-500/20 text-orange-500', trend: '2 due today' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold dark:text-white">Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400">Welcome back!</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Chart */}
      <div className="glass-panel p-6 rounded-2xl">
        <h2 className="text-xl font-semibold mb-6 dark:text-white">Email Analytics</h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={stats.emailTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="day" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: 'none', 
                  borderRadius: '10px',
                  color: '#fff'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="sent" 
                stroke="#3B82F6" 
                strokeWidth={3} 
                dot={{ r: 6 }} 
                activeDot={{ r: 8 }} 
              />
              <Line 
                type="monotone" 
                dataKey="opened" 
                stroke="#10B981" 
                strokeWidth={3} 
                dot={{ r: 6 }} 
                activeDot={{ r: 8 }} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass-panel p-6 rounded-2xl">
        <h2 className="text-xl font-semibold mb-6 dark:text-white">Recent Activity</h2>
        <div className="space-y-4">
          {activities.slice(0, 5).map((activity) => (
            <div 
              key={activity.id} 
              className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-700 last:border-0"
            >
              <div>
                <p className="font-medium dark:text-white">{activity.action}</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{activity.detail}</p>
              </div>
              <p className="text-gray-400 text-sm">{activity.time}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;