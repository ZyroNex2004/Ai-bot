import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { FiSearch, FiChevronRight } from 'react-icons/fi';
import { motion } from 'framer-motion';

const PriorityBadge = ({ priority }) => {
  const colors = { high: 'bg-red-500/20 text-red-500', medium: 'bg-yellow-500/20 text-yellow-500', low: 'bg-gray-500/20 text-gray-500' };
  return <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[priority]}`}>{priority}</span>;
};

const Inbox = () => {
  const { emails } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');

  const filteredEmails = emails.filter(email => {
    const matchesSearch = email.subject.toLowerCase().includes(searchTerm.toLowerCase()) || email.sender.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = filterPriority === 'all' || email.priority === filterPriority;
    return matchesSearch && matchesPriority;
  });

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <h1 className="text-3xl font-bold dark:text-white">Inbox</h1>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <input type="text" placeholder="Search emails..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-12 pr-4 py-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:border-blue-500 outline-none transition-colors dark:text-white" />
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        </div>
        <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} className="px-4 py-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 outline-none dark:text-white">
          <option value="all">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      <div className="space-y-4">
        {filteredEmails.map((email) => (
          <Link key={email.id} to={`/conversation/${email.id}`}>
            <motion.div whileHover={{ scale: 1.01 }} className="glass-panel p-5 rounded-2xl cursor-pointer">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">{email.name.charAt(0)}</div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold dark:text-white">{email.name}</h3>
                      <PriorityBadge priority={email.priority} />
                      {email.status === 'unread' && <span className="w-2 h-2 rounded-full bg-blue-500" />}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{email.subject}</p>
                    <p className="text-gray-500 dark:text-gray-500 text-sm mt-2 line-clamp-1">{email.preview}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <p className="text-gray-400 text-sm">{new Date(email.date).toLocaleDateString()}</p>
                  <FiChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </motion.div>
  );
};

export default Inbox;