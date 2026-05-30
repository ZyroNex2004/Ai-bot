import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { FiSend, FiArrowLeft, FiZap } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Conversation = () => {
  const { id } = useParams();
  const { emails } = useAppContext();
  const [replyText, setReplyText] = useState('');

  const email = emails.find(e => e.id === parseInt(id));

  if (!email) {
    return <div className="p-6 dark:text-white">Email not found</div>;
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <Link to="/inbox" className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-500">
        <FiArrowLeft /> Back to Inbox
      </Link>

      <div className="glass-panel p-6 rounded-2xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold dark:text-white">{email.subject}</h1>
            <p className="text-gray-500 dark:text-gray-400">{email.name} - {email.sender}</p>
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl">
            <FiZap /> AI Generate
          </motion.button>
        </div>

        <div className="space-y-4 h-96 overflow-y-auto mb-6">
          {email.messages && email.messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'you' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-md p-4 rounded-2xl ${msg.sender === 'you' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 dark:text-white'}`}>
                <p>{msg.text}</p>
                <p className="text-xs mt-2 opacity-70">{new Date(msg.date).toLocaleTimeString()}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <input
            type="text"
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Type your reply..."
            className="flex-1 px-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 outline-none dark:text-white"
          />
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-6 py-3 bg-blue-600 text-white rounded-xl flex items-center gap-2">
            <FiSend />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default Conversation;