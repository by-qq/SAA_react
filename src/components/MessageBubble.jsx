import React from 'react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

const MessageBubble = ({ message, isUser }) => {
  const { text, timestamp, role } = message;

  return (
    <div className={`message-container ${isUser ? 'user-message' : 'ai-message'}`}>
      <div className="message-avatar">
        {isUser ? (
          <div className="avatar user-avatar">
            <span>👤</span>
          </div>
        ) : (
          <div className="avatar ai-avatar">
            <span>🤖</span>
          </div>
        )}
      </div>

      <div className="message-content">
        <div className="message-header">
          <span className="message-sender">
            {isUser ? '您' : 'AI助手'}
          </span>
          <span className="message-time">
            {timestamp ? format(new Date(timestamp), 'HH:mm', { locale: zhCN }) : '刚刚'}
          </span>
        </div>

        <div className="message-text">
          {text}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;