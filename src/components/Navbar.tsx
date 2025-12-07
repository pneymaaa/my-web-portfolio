import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import catLogo from '../assets/img/kucingkoding.jpg';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  // { to: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const handleToggle = () => setOpen((prev) => !prev);
  const handleClose = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container">
        <div className="brand">
          <img className="brand-avatar" src={catLogo} alt="Kucing koding" />
          <span className="brand-name">Kamila Khalishah</span>
        </div>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={handleToggle}>
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? 'active nav-link' : 'nav-link')}
              onClick={handleClose}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
