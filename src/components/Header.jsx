import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { CATEGORIES } from '../data/products';
import {
  CartIcon,
  CloseIcon,
  MenuIcon,
  PhoneIcon,
  SearchIcon,
  TruckIcon,
} from './Icons';
import './Header.css';

export default function Header({ onNavigate, onSelectCategory, onSearch }) {
  const { totalItems, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [term, setTerm] = useState('');

  const handleSearch = (event) => {
    event.preventDefault();
    onSearch(term);
    setMenuOpen(false);
  };

  const handleNav = (target) => {
    onNavigate(target);
    setMenuOpen(false);
  };

  const handleCategory = (id) => {
    onSelectCategory(id);
    setMenuOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'ទំព័រដើម' },
    { id: 'categories', label: 'ប្រភេទទំនិញ' },
    { id: 'products', label: 'ផលិតផល' },
    { id: 'contact', label: 'ទំនាក់ទំនង' },
  ];

  const searchForm = (className) => (
    <form className={className} onSubmit={handleSearch} role="search">
      <span className="search__icon">
        <SearchIcon size={17} />
      </span>
      <input
        className="search__input"
        type="search"
        value={term}
        onChange={(event) => setTerm(event.target.value)}
        placeholder="ស្វែងរកផលិតផល..."
        aria-label="ស្វែងរកផលិតផល"
      />
      <button className="search__btn" type="submit" aria-label="ស្វែងរក">
        <SearchIcon size={16} />
      </button>
    </form>
  );

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__group">
            <span className="topbar__item">
              <TruckIcon size={15} /> ដឹកជញ្ជូនឥតគិតថ្លៃក្នុងក្រុងប៉ោយប៉ែត និងរខេត្តបន្ទាយមានជ័យ
            </span>
            <span className="topbar__item topbar__item--hide-sm">
              ធានាផលិតផលពិត 100%
            </span>
          </div>
          <div className="topbar__group">
            <a className="topbar__item" href="tel:012345678">
              <PhoneIcon size={14} /> +855 88 43 43 456
            </a>
          </div>
        </div>
      </div>

      <div className="container header-main">
        <button className="brand" type="button" onClick={() => handleNav('home')}>
          <span className="brand__mark" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="12" rx="2" />
              <path d="M8 20h8M12 16v4" />
            </svg>
          </span>
          <span className="brand__text">
            <span className="brand__name">រដ្ឋា កុំព្យូទ័រ</span>
            <span className="brand__tag">RATHA Computer Shop</span>
          </span>
        </button>

        <nav className="nav" aria-label="ម៉ឺនុយមេ">
          {navItems.map((item) => (
            <button
              key={item.id}
              className="nav__link"
              type="button"
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          {searchForm('search')}
          <button className="cart-btn" type="button" onClick={openCart} aria-label="បើកកន្ត្រកទំនិញ">
            <CartIcon size={18} />
            <span className="cart-btn__label">កន្ត្រក</span>
            {totalItems > 0 && <span className="cart-btn__count">{totalItems}</span>}
          </button>
          <button
            className="menu-btn"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="បើកម៉ឺនុយ"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}>
        <div className="container">
          {searchForm('search search--mobile')}
          <nav className="mobile-menu__nav" aria-label="ម៉ឺនុយទូរស័ព្ទ">
            {navItems.map((item) => (
              <button
                key={item.id}
                className="mobile-menu__link"
                type="button"
                onClick={() => handleNav(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="mobile-menu__cats">
            {CATEGORIES.filter((category) => category.id !== 'all').map((category) => (
              <button
                key={category.id}
                className="mobile-menu__cat"
                type="button"
                onClick={() => handleCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
