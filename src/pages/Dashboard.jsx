import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAuthToken, removeAuthToken } from '../utils/auth';

const Dashboard = () => {
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    // 这里可以添加获取用户信息的 API 调用
    // 暂时使用模拟数据
    const token = getAuthToken();
    if (!token) {
      navigate('/login');
    } else {
      // 在实际项目中，这里应该调用 API 获取用户信息
      setUserInfo({
        username: '已登录用户',
        email: 'user@example.com',
        loginTime: new Date().toLocaleString()
      });
    }
  }, [navigate]);

  const handleLogout = () => {
    removeAuthToken();
    navigate('/login');
  };

  return (
    <div className="page-container">
      <div className="dashboard">
        <header className="dashboard-header">
          <h1>欢迎来到用户仪表盘</h1>
          <button onClick={handleLogout} className="logout-btn">
            退出登录
          </button>
        </header>

        <div className="dashboard-content">
          <div className="welcome-card">
            <h2>登录成功！</h2>
            <p>您已成功登录系统。</p>

            {userInfo && (
              <div className="user-info">
                <h3>用户信息</h3>
                <ul>
                  <li><strong>用户名:</strong> {userInfo.username}</li>
                  <li><strong>邮箱:</strong> {userInfo.email || '未设置'}</li>
                  <li><strong>登录时间:</strong> {userInfo.loginTime}</li>
                  <li><strong>Token状态:</strong> ✓ 有效</li>
                </ul>
              </div>
            )}

            <div className="api-example">
              <h3>API 调用示例</h3>
              <p>您的访问令牌已存储在本地，可用于调用受保护的 API 端点。</p>
              <div className="code-block">
                <pre>
{`curl -X GET http://127.0.0.1:8002/api/protected \\
  -H "Authorization: Bearer ${getAuthToken()?.substring(0, 20)}..."`}
                </pre>
              </div>
            </div>
          </div>

          <div className="dashboard-actions">
            <h3>可用操作</h3>
            <div className="action-buttons">
              <button className="action-btn">查看个人资料</button>
              <button className="action-btn">修改密码</button>
              <button className="action-btn">系统设置</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;