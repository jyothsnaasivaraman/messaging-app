
import React from 'react';
import { FAMILY_MEMBERS } from '../constants';
import type { User } from '../types';

interface LoginScreenProps {
  onSelectUser: (user: User) => void;
  isLoading: boolean;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onSelectUser, isLoading }) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 dark:bg-gray-900 p-4">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-white">Family Chat</h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 mt-2">Who are you?</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {FAMILY_MEMBERS.map((user) => (
          <button
            key={user.id}
            onClick={() => onSelectUser(user)}
            disabled={isLoading}
            className="flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="w-24 h-24 rounded-full mb-4 border-4 border-white dark:border-gray-700"
            />
            <span className="text-xl font-semibold text-gray-700 dark:text-gray-200">{user.name}</span>
          </button>
        ))}
      </div>
      {isLoading && (
        <div className="mt-8 flex items-center space-x-2 text-gray-500 dark:text-gray-400">
          <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span>Connecting...</span>
        </div>
      )}
    </div>
  );
};

export default LoginScreen;
