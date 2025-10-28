
import React, { useState } from 'react';
import type { Chat } from '@google/genai';
import LoginScreen from './components/LoginScreen';
import ChatScreen from './components/ChatScreen';
import type { User } from './types';
import { initChat } from './services/geminiService';
import { FAMILY_MEMBERS } from './constants';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [otherUser, setOtherUser] = useState<User | null>(null);
  const [geminiChat, setGeminiChat] = useState<Chat | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (selectedUser: User) => {
    setIsLoading(true);
    const otherFamilyMember = FAMILY_MEMBERS.find(member => member.id !== selectedUser.id);
    if (!otherFamilyMember) {
        // Fallback in case there's only one member, which shouldn't happen with current constants
        console.error("Could not find another family member to chat with.");
        setIsLoading(false);
        return;
    }
    
    setCurrentUser(selectedUser);
    setOtherUser(otherFamilyMember);

    try {
      const chat = await initChat(selectedUser, otherFamilyMember);
      setGeminiChat(chat);
    } catch (error) {
      console.error("Failed to initialize Gemini chat:", error);
      // Handle error state, maybe show a message to the user
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setOtherUser(null);
    setGeminiChat(null);
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-900 w-full h-screen text-gray-800 dark:text-gray-200">
      {currentUser && otherUser && geminiChat ? (
        <ChatScreen currentUser={currentUser} otherUser={otherUser} geminiChat={geminiChat} onLogout={handleLogout} />
      ) : (
        <LoginScreen onSelectUser={handleLogin} isLoading={isLoading} />
      )}
    </div>
  );
};

export default App;
