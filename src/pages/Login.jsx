import React from 'react';
import { Lock, Mail } from 'lucide-react';
import './Login.css';

const Login = () => {
  return (
    <div className="login-page animate-fade-in">
      <div className="container login-container">
        <div className="login-card">
          <div className="login-header">
            <h2>Welcome Back</h2>
            <p>Login to access your Aura College portal</p>
          </div>
          
          <form className="login-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-with-icon">
                <Mail size={18} className="input-icon" />
                <input type="email" id="email" placeholder="student@auracollege.edu" required />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-with-icon">
                <Lock size={18} className="input-icon" />
                <input type="password" id="password" placeholder="••••••••" required />
              </div>
              <div className="forgot-password">
                <a href="#">Forgot password?</a>
              </div>
            </div>
            
            <button type="submit" className="btn btn-primary btn-submit">
              Sign In
            </button>
          </form>
          
          <div className="login-footer">
            <p>Don't have an account? Contact the IT helpdesk.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
