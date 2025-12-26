import React from 'react';
import LoginForm from '../components/LoginForm';

const LoginPage = () => {
  return (
    <div className="page-container">
      <div className="auth-page">
        <div className="auth-card">
          <LoginForm />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;