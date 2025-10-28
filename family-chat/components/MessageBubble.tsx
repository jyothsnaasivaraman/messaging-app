
import React from 'react';
import type { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
  isCurrentUser: boolean;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isCurrentUser }) => {
  const bubbleAlignment = isCurrentUser ? 'justify-end' : 'justify-start';
  const bubbleColor = isCurrentUser
    ? 'bg-blue-600 text-white'
    : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  const bubbleRadius = isCurrentUser
    ? 'rounded-l-2xl rounded-tr-2xl'
    : 'rounded-r-2xl rounded-tl-2xl';

  return (
    <div className={`flex items-end gap-2 ${bubbleAlignment}`}>
      {!isCurrentUser && (
        <img
          src={message.user.avatar}
          alt={message.user.name}
          className="w-8 h-8 rounded-full"
        />
      )}
      <div
        className={`max-w-xs md:max-w-md p-3 ${bubbleColor} ${bubbleRadius} shadow-md`}
      >
        <p className="text-sm break-words">{message.text}</p>
      </div>
    </div>
  );
};

export default MessageBubble;
