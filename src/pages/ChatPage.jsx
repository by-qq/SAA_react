import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAuthToken, removeAuthToken } from '../utils/auth';
import { sendChatMessage, clearChatHistory } from '../api/chat';
import ChatSidebar from '../components/ChatSidebar';
import MessageBubble from '../components/MessageBubble';
import ChatInput from '../components/ChatInput';

const ChatPage = () => {
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);

  // 状态管理
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentSession, setCurrentSession] = useState(null);
  const [userInfo, setUserInfo] = useState(null);

  // 模拟聊天会话历史
  const [chatSessions, setChatSessions] = useState([
    { id: 'session-1', title: '第一次对话', time: '今天 10:30', messages: 5 },
    { id: 'session-2', title: '关于编程问题', time: '昨天 14:20', messages: 8 },
    { id: 'session-3', title: '学习建议', time: '前天 09:15', messages: 3 },
  ]);

  // 检查认证状态
  useEffect(() => {
    const token = getAuthToken();
    if (!token) {
      navigate('/login');
    } else {
      // 初始化用户信息
      setUserInfo({
        username: localStorage.getItem('username') || '用户',
        email: localStorage.getItem('email') || '',
        loginTime: new Date().toLocaleString('zh-CN')
      });

      // 初始化欢迎消息
      const welcomeMessage = {
        id: 'welcome',
        text: '您好！我是您的AI助手，很高兴为您服务。请问有什么可以帮助您的吗？',
        sender: 'ai',
        timestamp: new Date(),
      };

      setMessages([welcomeMessage]);
    }
  }, [navigate]);

  // 滚动到最新消息
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // 发送消息
  const handleSendMessage = async (text) => {
    if (!text.trim()) return;

    // 用户消息
    const userMessage = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // 发送到后端 API
      const response = await sendChatMessage({
        text,
        user_role: "public",
        requester: userInfo?.username || "anonymous",
        session_id: currentSession,
      });

      // AI 回复
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        text: response.answer || '抱歉，我暂时无法回答这个问题。',
        sender: 'ai',
        timestamp: new Date(),
        sessionId: response.session_id,
        activeRoute: response.active_route,
      };

      setMessages(prev => [...prev, aiMessage]);

      // 如果是新会话，添加到侧边栏
      if (response.session_id && !currentSession) {
        const newSession = {
          id: response.session_id,
          title: text.length > 20 ? text.substring(0, 20) + '...' : text,
          time: '刚刚',
          messages: 1,
        };
        setChatSessions(prev => [newSession, ...prev]);
        setCurrentSession(response.session_id);
      }
    } catch (error) {
      console.error('发送消息失败:', error);

      // 错误消息
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        text: '抱歉，消息发送失败。请检查网络连接或稍后重试。',
        sender: 'ai',
        timestamp: new Date(),
        isError: true,
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // 新对话
  const handleNewChat = () => {
    setMessages([]);
    setCurrentSession(null);

    const welcomeMessage = {
      id: 'welcome',
      text: '您好！我是您的AI助手，很高兴为您服务。请问有什么可以帮助您的吗？',
      sender: 'ai',
      timestamp: new Date(),
    };

    setMessages([welcomeMessage]);
  };

  // 选择会话
  const handleSelectSession = (sessionId) => {
    setCurrentSession(sessionId);
    // 这里可以加载特定会话的历史消息
    // 暂时使用模拟数据
    setMessages([
      {
        id: '1',
        text: '这是历史对话的消息示例。',
        sender: 'user',
        timestamp: new Date('2024-01-01T10:00:00'),
      },
      {
        id: '2',
        text: '这是AI的历史回复。',
        sender: 'ai',
        timestamp: new Date('2024-01-01T10:01:00'),
      },
    ]);
  };

  // 清空历史
  const handleClearHistory = async () => {
    if (window.confirm('确定要清空所有对话历史吗？此操作不可撤销。')) {
      try {
        await clearChatHistory(currentSession);
        setChatSessions([]);
        setMessages([]);
        setCurrentSession(null);
      } catch (error) {
        console.error('清空历史失败:', error);
        alert('清空历史失败，请重试。');
      }
    }
  };

  // 退出登录
  const handleLogout = () => {
    removeAuthToken();
    navigate('/login');
  };

  // 模拟示例问题
  const exampleQuestions = [
    '你能做什么？',
    '写一个Python函数',
    '解释一下机器学习',
    '如何学习编程？',
  ];

  return (
    <div className="chat-page">
      <ChatSidebar
        chatSessions={chatSessions}
        activeSession={currentSession}
        onSelectSession={handleSelectSession}
        onNewChat={handleNewChat}
        onClearHistory={handleClearHistory}
      />

      <div className="chat-main">
        <header className="chat-header">
          <div className="header-left">
            <h1>AI 聊天助手</h1>
            <div className="user-status">
              <span className="status-dot"></span>
              <span>在线</span>
            </div>
          </div>
          <div className="header-right">
            <div className="user-profile">
              <span className="user-name">{userInfo?.username}</span>
              <button onClick={handleLogout} className="logout-btn">
                退出登录
              </button>
            </div>
          </div>
        </header>

        <div className="chat-container">
          <div className="messages-area">
            {messages.length === 0 ? (
              <div className="empty-chat">
                <div className="welcome-message">
                  <h2>欢迎使用 AI 聊天助手</h2>
                  <p>开始一个新的对话，或从侧边栏选择历史对话</p>

                  <div className="example-questions">
                    <p>试试这些示例问题：</p>
                    <div className="question-grid">
                      {exampleQuestions.map((question, index) => (
                        <button
                          key={index}
                          className="example-question"
                          onClick={() => handleSendMessage(question)}
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {messages.map((message) => (
                  <MessageBubble
                    key={message.id}
                    message={message}
                    isUser={message.sender === 'user'}
                  />
                ))}
                {isLoading && (
                  <div className="typing-indicator-bubble">
                    <div className="typing-dots">
                      <div className="dot"></div>
                      <div className="dot"></div>
                      <div className="dot"></div>
                    </div>
                    <span>正在思考...</span>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          <div className="chat-input-area">
            <ChatInput
              onSendMessage={handleSendMessage}
              disabled={isLoading}
            />

            <div className="input-footer">
              <p className="disclaimer">
                AI助手可能会产生不准确的信息，请谨慎参考。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;