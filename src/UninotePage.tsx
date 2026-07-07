import React, { useState } from 'react';

interface UninotePageProps {
  onNavigate: (path: string) => void;
}

export function UninotePage({ onNavigate }: UninotePageProps) {
  // Preset defaults as shown in reference screenshot
  const [email, setEmail] = useState('wijayadoni37@gmail.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onNavigate('/meetings');
    }, 1200);
  };

  return (
    <div className="uninote-page-wrapper">
      {/* Back to Cafe navigation */}
      <button 
        className="btn-return-home" 
        onClick={() => onNavigate('/')}
      >
        ← Back to Cafe
      </button>

      <div className="uninote-grid">
        
        {/* Left Side Panel (Illustration & Marketing Slogan) */}
        <div className="uninote-left">
          
          {/* Uninote Brand Logo */}
          <div className="uninote-left-logo">
            {/* Hexagonal Blue/Purple Shield Logo */}
            <svg className="uninote-logo-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="rgba(79, 70, 229, 0.1)"/>
              <path d="M9 11l2 2 4-4" />
            </svg>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1E293B', fontFamily: 'system-ui, sans-serif' }}>Uninote</span>
          </div>

          {/* Centered Slogans & Illustration */}
          <div className="uninote-left-content">
            <h1 className="uninote-left-title">
              Record all activity Logs for<br />AI era
            </h1>
            <p className="uninote-left-desc">
              More effectively with optimized workflows.
            </p>
            <div className="uninote-left-illustration-wrapper">
              <img 
                src="/uninote_illustration.jpg" 
                alt="Uninote collaboration vector line art showing team working on analytics screen" 
                className="uninote-left-illustration"
              />
            </div>
          </div>

          {/* Spacer to match layout height */}
          <div></div>

        </div>

        {/* Right Side Panel (Secure Login & SSO) */}
        <div className="uninote-right">
          
          {/* Top Actions: Help & English Selector */}
          <div className="uninote-right-actions">
            
            {/* Help Question Circle Icon */}
            <button className="btn-help-circle" aria-label="Help" onClick={() => window.open('https://help.uninote.ai/en', '_blank')}>
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                <line x1="12" y1="17" x2="12.01" y2="17"></line>
              </svg>
            </button>

            {/* Language Toggle Dropdown */}
            <button className="btn-lang-toggle" onClick={() => alert("Language switcher opened...")}>
              English
            </button>

          </div>

          <div className="uninote-login-container">
            
            <div className="uninote-right-header">
              <h2 className="uninote-right-title">Log in to your account</h2>
              <p className="uninote-right-subtitle">
                Don't have an account?{' '}
                <a 
                  href="#" 
                  className="uninote-signup-link" 
                  onClick={(e) => { e.preventDefault(); alert("Sign up path clicked"); }}
                >
                  Sign Up
                </a>
              </p>
            </div>

            <form className="uninote-form" onSubmit={handleSubmit}>
              
              {/* Email Address Input */}
              <div className="uninote-input-group">
                <input 
                  type="email" 
                  className="uninote-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading}
                />
                <span className="uninote-label-outlined">Email address</span>
              </div>

              {/* Password Input */}
              <div className="uninote-input-group">
                <div style={{ position: 'relative' }}>
                  <input 
                    type={showPassword ? "text" : "password"} 
                    className="uninote-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={isLoading}
                  />
                  <span className="uninote-label-outlined">Password</span>
                  
                  {/* Eye Toggle Icon */}
                  <button 
                    type="button" 
                    className="password-toggle-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      /* Eye Off */
                      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                      </svg>
                    ) : (
                      /* Eye On */
                      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Forgot Password */}
              <a href="#" className="uninote-forgot" onClick={(e) => { e.preventDefault(); alert("Directing to forgot password flow..."); }}>
                Forgot password?
              </a>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="uninote-btn"
                disabled={isLoading}
              >
                {isLoading ? 'Logging in...' : 'Log in'}
              </button>

            </form>

            {/* SSO Divider */}
            <div className="sso-divider">
              OR
            </div>

            {/* Social SSO Group List */}
            <div className="sso-list">
              
              {/* Google Button */}
              <button className="sso-button" onClick={() => alert("Redirecting to Google OAuth...")}>
                <svg className="sso-logo" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <span>Continue with Google</span>
              </button>

              {/* Microsoft Button */}
              <button className="sso-button" onClick={() => alert("Redirecting to Microsoft OAuth...")}>
                {/* Microsoft 4-Color Grid Logo */}
                <svg className="sso-logo" width="18" height="18" viewBox="0 0 23 23">
                  <rect x="0" y="0" width="11" height="11" fill="#F25022"/>
                  <rect x="12" y="0" width="11" height="11" fill="#7FBA00"/>
                  <rect x="0" y="12" width="11" height="11" fill="#00A4EF"/>
                  <rect x="12" y="12" width="11" height="11" fill="#FFB900"/>
                </svg>
                <span>Continue with Microsoft</span>
              </button>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
