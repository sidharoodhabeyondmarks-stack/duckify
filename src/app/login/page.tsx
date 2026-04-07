"use client";

import React, { useState } from 'react';
import { Bird, ArrowRight } from '@phosphor-icons/react';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      window.location.href = '/';
    }, 1500);
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative'
    }}>
      <div className="login-card" style={{
        background: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        padding: '48px',
        borderRadius: '16px',
        width: '100%',
        maxWidth: '400px',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)'
      }}>
        
        <Link href="/" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', textDecoration: 'none', color: 'white', marginBottom: '32px' }}>
          <Bird weight="fill" size={48} color="#1ed760" />
          <h1 style={{ fontSize: '32px', fontWeight: '700', letterSpacing: '-1px' }}>Duckify</h1>
        </Link>
        
        <h2 style={{ textAlign: 'center', marginBottom: '32px', fontSize: '24px', fontWeight: '600' }}>Log in to Duckify</h2>
        
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label htmlFor="email" style={{ fontSize: '14px', fontWeight: '600', color: '#b3b3b3' }}>Email or username</label>
            <input 
              type="text" 
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email or username"
              required
              style={{
                width: '100%',
                padding: '14px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '8px',
                color: 'white',
                fontSize: '16px',
                outline: 'none',
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => e.target.style.borderColor = '#1ed760'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
            />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label htmlFor="password" style={{ fontSize: '14px', fontWeight: '600', color: '#b3b3b3' }}>Password</label>
            <input 
              type="password" 
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              style={{
                width: '100%',
                padding: '14px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '8px',
                color: 'white',
                fontSize: '16px',
                outline: 'none',
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => e.target.style.borderColor = '#1ed760'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
            />
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '4px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#b3b3b3', cursor: 'pointer' }}>
              <input type="checkbox" style={{ accentColor: '#1ed760' }} />
              Remember me
            </label>
            <a href="#" style={{ fontSize: '14px', color: 'white', fontWeight: '600', textDecoration: 'none' }}>Forgot your password?</a>
          </div>
          
          <button 
            type="submit" 
            disabled={isLoading}
            style={{
              marginTop: '16px',
              width: '100%',
              padding: '14px',
              background: '#1ed760',
              color: 'black',
              border: 'none',
              borderRadius: '24px',
              fontSize: '16px',
              fontWeight: '700',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              transition: 'transform 0.2s, background-color 0.2s',
              opacity: isLoading ? 0.7 : 1
            }}
            onMouseOver={(e) => { if (!isLoading) e.currentTarget.style.transform = 'scale(1.02)'; e.currentTarget.style.backgroundColor = '#1fdf64'; }}
            onMouseOut={(e) => { if (!isLoading) e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.backgroundColor = '#1ed760'; }}
            onMouseDown={(e) => { if (!isLoading) e.currentTarget.style.transform = 'scale(0.98)'; }}
            onMouseUp={(e) => { if (!isLoading) e.currentTarget.style.transform = 'scale(1.02)'; }}
          >
            {isLoading ? "Signing in..." : <>Log In <ArrowRight weight="bold" /></>}
          </button>
        </form>
        
        <div style={{ marginTop: '32px', textAlign: 'center', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '24px' }}>
          <p style={{ color: '#b3b3b3', fontSize: '14px' }}>
            Don't have an account? <br /><br />
            <a href="#" style={{ color: 'white', fontWeight: '600', textDecoration: 'none', borderBottom: '1px solid white', paddingBottom: '2px' }}>Sign up for Duckify</a>
          </p>
        </div>
      </div>
    </div>
  );
}
