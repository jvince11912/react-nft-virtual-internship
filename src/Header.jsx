import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Header.css'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link
          className="site-header__brand"
          to="/"
          aria-label="Hot Collections home"
        >
          <svg
            className="site-header__logo"
            viewBox="0 0 36 36"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="hot-collections-logo" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#aa3bff" />
                <stop offset="100%" stopColor="#6325e8" />
              </linearGradient>
            </defs>
            <rect
              x="1"
              y="1"
              width="34"
              height="34"
              rx="11"
              fill="url(#hot-collections-logo)"
            />
            <path
              d="m18 7 9 5.2v10.6L18 28l-9-5.2V12.2L18 7Z"
              fill="none"
              stroke="#fff"
              strokeLinejoin="round"
              strokeWidth="2"
            />
            <path
              d="m18 7 0 10.8m9-5.6-9 5.6-9-5.6m9 5.6V28"
              fill="none"
              stroke="#fff"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
          <span>JV Hot Collections</span>
        </Link>

        <div className="site-header__search" role="search">
          <svg
            className="site-header__search-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
          </svg>
          <input
            type="search"
            aria-label="Search items"
            placeholder="Search item here..."
          />
        </div>

        <button
          className="site-header__menu-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="site-header-navigation"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          <span className="site-header__menu-icon" aria-hidden="true" />
        </button>

        <nav
          className={`site-header__nav${isMenuOpen ? ' is-open' : ''}`}
          id="site-header-navigation"
          aria-label="Main navigation"
        >
          <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/explore" onClick={() => setIsMenuOpen(false)}>Explore</Link>
          <Link to="#" onClick={() => setIsMenuOpen(false)}>Connect</Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
