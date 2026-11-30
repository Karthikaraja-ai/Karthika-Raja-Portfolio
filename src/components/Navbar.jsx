import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTENTS_ITEMS } from '../data/portfolioData';

const QUICK_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-navbar">
      <nav className="navbar-inner" aria-label="Primary navigation">
        <a href="#top" className="nav-brand">
          <span>KARTHIKA RAJA</span>
        </a>

        <div className="nav-links-desktop">
          {QUICK_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="nav-mobile-btn"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
        </button>
      </nav>

      {open && (
        <div className="nav-mobile-drawer">
          {CONTENTS_ITEMS.map((item) => (
            <a
              key={item.num}
              href={item.href}
              className="nav-link"
              style={{ padding: '6px 0', fontSize: '0.95rem' }}
              onClick={() => setOpen(false)}
            >
              <span className="font-mono-tech" style={{ fontSize: '0.75rem', marginRight: '8px', opacity: 0.6 }}>
                {item.num}
              </span>
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
