import React from 'react';

function Navbar() {
  return (
    <nav style={{ padding: '1rem', background: '#222', color: '#fff' }}>
      <a href="/" style={{ color: '#fff', marginRight: 16 }}>Home</a>
      <a href="/gallery" style={{ color: '#fff', marginRight: 16 }}>Gallery</a>
      <a href="/cart" style={{ color: '#fff', marginRight: 16 }}>Cart</a>
      <a href="/login" style={{ color: '#fff', marginRight: 16 }}>Login</a>
      <a href="/register" style={{ color: '#fff', marginRight: 16 }}>Register</a>
      <a href="/user/dashboard" style={{ color: '#fff', marginRight: 16 }}>User Dashboard</a>
      <a href="/artist/dashboard" style={{ color: '#fff' }}>Artist Dashboard</a>
    </nav>
  );
}

export default Navbar;
