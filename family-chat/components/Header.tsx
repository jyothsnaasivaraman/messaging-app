
import React from 'react';
import type { User } from '../types';
import { LogoutIcon } from '../constants';

interface HeaderProps {
  user: User;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  return (
    <div className="flex items-center justify-between p-3 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 shadow-sm">
      <div className="flex items-center space-x-3">
        <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
        <div>
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">{user.name}</h2>
          <p className="text-sm text-green-500">Online</p>
        </div>
      </div>
      <button 
        onClick={onLogout} 
        className="p-2 text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400 transition-colors rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
        aria-label="Logout"
        title="Logout"
      >
        <LogoutIcon className="w-6 h-6" />
      </button>
    </div>
  );
};

export default Header;
