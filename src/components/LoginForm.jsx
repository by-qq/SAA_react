import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../api/auth';
import { setAuthToken } from '../utils/auth';

const LoginForm = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
  };

    // 在 handleSubmit 函数中，登录成功后跳转到 /chat
    const handleSubmit = async (e) => {
      e.preventDefault();
      setError('');
      setLoading(true);

      try {
        // 发送登录请求
        const response = await loginUser(credentials);

        // 存储 token
        setAuthToken(response.access_token);

        // 存储用户信息（如果需要）
        localStorage.setItem('username', credentials.username);

        // 登录成功后跳转到聊天页面
        navigate('/chat');
      } catch (err) {
        setError(err.message || '登录失败，请检查用户名和密码');
      } finally {
        setLoading(false);
      }
    };
  return (
    <div className="auth-form-container">
      <h2>用户登录</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        {error && <div className="error-message">{error}</div>}

        <div className="form-group">
          <label htmlFor="username">用户名</label>
          <input
            type="text"
            id="username"
            name="username"
            value={credentials.username}
            onChange={handleChange}
            required
            placeholder="请输入用户名"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">密码</label>
          <input
            type="password"
            id="password"
            name="password"
            value={credentials.password}
            onChange={handleChange}
            required
            placeholder="请输入密码"
          />
        </div>

        <button
          type="submit"
          className="submit-btn"
          disabled={loading}
        >
          {loading ? '登录中...' : '登录'}
        </button>

        <div className="form-footer">
          <span>还没有账户？</span>
          <button
            type="button"
            className="link-btn"
            onClick={() => navigate('/register')}
          >
            立即注册
          </button>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;