
import React, { useState, useEffect, useRef } from 'react';
import type { Chat } from '@google/genai';
import type { User, Message } from '../types';
import Header from './Header';
import MessageBubble from './MessageBubble';
import MessageInput from './MessageInput';
import TypingIndicator from './TypingIndicator';

interface ChatScreenProps {
  currentUser: User;
  otherUser: User;
  geminiChat: Chat;
  onLogout: () => void;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ currentUser, otherUser, geminiChat, onLogout }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Start with a welcome message from the other user
    setMessages([
      {
        id: 'welcome-1',
        text: `Hey ${currentUser.name}! Glad you're here. 😊`,
        timestamp: Date.now(),
        user: otherUser,
      },
    ]);
  }, [currentUser.name, otherUser]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      text,
      timestamp: Date.now(),
      user: currentUser,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const response = await geminiChat.sendMessage({ message: text });
      const aiResponse: Message = {
        id: `resp-${Date.now()}`,
        text: response.text,
        timestamp: Date.now(),
        user: otherUser,
      };
      setMessages((prev) => [...prev, aiResponse]);
    } catch (error) {
      console.error("Gemini API error:", error);
      const errorMessage: Message = {
        id: `err-${Date.now()}`,
        text: "Sorry, I'm having a little trouble responding right now.",
        timestamp: Date.now(),
        user: otherUser,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-2xl mx-auto bg-white dark:bg-gray-800 shadow-2xl">
      <Header user={otherUser} onLogout={onLogout} />
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} isCurrentUser={msg.user.id === currentUser.id} />
        ))}
        {isTyping && <TypingIndicator user={otherUser} />}
        <div ref={messagesEndRef} />
      </div>
      <MessageInput onSendMessage={handleSendMessage} />
    </div>
  );
};

export default ChatScreen;
