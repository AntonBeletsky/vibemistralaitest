import { useState } from 'react';
import Icon from './Icon.jsx';

export default function Header({ cartCount, query, onQueryChange }) {
  const [searchOpen, setSearchOpen] = useState(false);

  return <header className="site-header">
    <div className="container header-inner">
      <a className="brand" href="#catalog" aria-label="FORM — Home"><span className="brand-mark">F</span><span>FORM<span className="brand-dot">.</span></span></a>
      <nav className="main-nav" aria-label="Main navigation">
        <a className="active" href="#catalog">Catalog</a>
        <a href="#catalog">New arrivals</a>
        <a href="#catalog">Collections</a>
        <a href="#footer">About us</a>
      </nav>
      <div className="header-actions">
        <button className="icon-button" type="button" aria-label="Search" aria-expanded={searchOpen} onClick={() => setSearchOpen(value => !value)}><Icon name="search" /></button>
        <button className="icon-button" type="button" aria-label="Cart"><Icon name="cart" /><span className="cart-count">{cartCount}</span></button>
      </div>
    </div>
    {searchOpen && <div className="search-panel">
      <div className="container py-3">
        <div className="search-box">
          <Icon name="search" />
          <input type="search" value={query} onChange={event => onQueryChange(event.target.value)} placeholder="Product, brand or category" aria-label="Search products" autoFocus />
          <button className="search-clear" type="button" aria-label="Clear search" onClick={() => onQueryChange('')}>×</button>
        </div>
      </div>
    </div>}
  </header>;
}
