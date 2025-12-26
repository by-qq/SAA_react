import React from 'react';
import RegisterForm from '../components/RegisterForm';

const RegisterPage = () => {
  return (
    <div className="page-container">
      <div className="auth-page">
        <div className="auth-card">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;