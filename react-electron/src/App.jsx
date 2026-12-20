import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import FilterSidebar from './components/FilterSidebar.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import Icon from './components/Icon.jsx';
import { products } from './data/products.js';
import { productLabel } from './utils.js';

const perPage = 6;
const createDefaultFilters = () => ({ category: 'All', brands: [], minPrice: 0, maxPrice: 2000, rating: 0, availableOnly: false });

export default function App() {
  const [filters, setFilters] = useState(createDefaultFilters);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('popular');
  const [page, setPage] = useState(1);
  const [view, setView] = useState('grid');
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [toast, setToast] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    setPage(1);
  }, [filters, query, sort]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(''), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products.filter(product => {
      const categoryMatch = filters.category === 'All' || product.category === filters.category;
      const brandMatch = filters.brands.length === 0 || filters.brands.includes(product.brand);
      const priceMatch = product.price >= filters.minPrice && product.price <= filters.maxPrice;
      const ratingMatch = product.rating >= filters.rating;
      const availabilityMatch = !filters.availableOnly || product.available;
      const searchText = `${product.name} ${product.brand} ${product.category}`.toLowerCase();
      const queryMatch = !normalizedQuery || searchText.includes(normalizedQuery);
      return categoryMatch && brandMatch && priceMatch && ratingMatch && availabilityMatch && queryMatch;
    }).sort((a, b) => {
      if (sort === 'priceAsc') return a.price - b.price;
      if (sort === 'priceDesc') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      return b.popularity - a.popularity;
    });
  }, [filters, query, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / perPage));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * perPage;
  const visibleProducts = filteredProducts.slice(startIndex, startIndex + perPage);
  const end = Math.min(startIndex + perPage, filteredProducts.length);

  const updateFilters = patch => setFilters(previous => ({ ...previous, ...patch }));
  const resetFilters = () => {
    setFilters(createDefaultFilters());
    setQuery('');
    setSort('popular');
    setPage(1);
  };
  const addToCart = product => {
    const alreadyAdded = cart.includes(product.id);
    setCart(previous => alreadyAdded ? previous : [...previous, product.id]);
    setToast(alreadyAdded ? `${product.name} is already in cart` : `${product.name} added to cart`);
  };
  const toggleFavorite = id => setFavorites(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id]);
  const applyFilters = () => {
    setFiltersOpen(false);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setToast('Filters applied');
  };
  const changePage = nextPage => {
    setPage(nextPage);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return <>
    <Header cartCount={cart.length} query={query} onQueryChange={setQuery} />
    <main>
      <section className="hero">
        <div className="container">
          <div className="hero-card">
            <div className="hero-eyebrow">New collection 2026</div>
            <h1>Technology for your everyday life</h1>
            <p>We select functional devices that work beautifully, last long and fit effortlessly into your daily routine.</p>
            <div className="hero-stats">
              <div className="hero-stat"><strong>120+</strong><span>products in catalog</span></div>
              <div className="hero-stat"><strong>4.9</strong><span>average rating</span></div>
              <div className="hero-stat"><strong>24 h</strong><span>delivery in your city</span></div>
            </div>
          </div>
        </div>
      </section>
      <div className="container pb-4" id="catalog">
        <div className="row g-4">
          <FilterSidebar filters={filters} onChange={updateFilters} onReset={resetFilters} onApply={applyFilters} open={filtersOpen} onToggle={() => setFiltersOpen(value => !value)} />
          <section className="col-lg-9" aria-label="Product catalog">
            <div className="catalog-toolbar">
              <div className="catalog-title"><h2>Catalog</h2><p id="resultCount" aria-live="polite">{filteredProducts.length ? `Showing ${startIndex + 1}–${end} of ${filteredProducts.length} ${productLabel(filteredProducts.length)}` : '0 products'}</p></div>
              <div className="toolbar-actions">
                <label className="sort-control">Sort by<select className="form-select" value={sort} onChange={event => setSort(event.target.value)} aria-label="Sort products"><option value="popular">Most popular</option><option value="priceAsc">Price: low to high</option><option value="priceDesc">Price: high to low</option><option value="rating">Highest rated</option></select></label>
                <div className="view-toggle" role="group" aria-label="Catalog view">
                  <button className={`view-button${view === 'grid' ? ' active' : ''}`} type="button" onClick={() => setView('grid')} aria-label="Grid view" aria-pressed={view === 'grid'}><Icon name="grid" /></button>
                  <button className={`view-button${view === 'list' ? ' active' : ''}`} type="button" onClick={() => setView('list')} aria-label="List view" aria-pressed={view === 'list'}><Icon name="list" /></button>
                </div>
              </div>
            </div>
            <ProductGrid products={visibleProducts} total={filteredProducts.length} page={currentPage} totalPages={filteredProducts.length ? totalPages : 0} onPageChange={changePage} view={view} favorites={favorites} cart={cart} onFavorite={toggleFavorite} onAdd={addToCart} onReset={resetFilters} />
          </section>
        </div>
      </div>
    </main>
    <footer className="site-footer" id="footer">
      <div className="container footer-inner"><a className="brand" href="#catalog"><span className="brand-mark">F</span><span>FORM<span className="brand-dot">.</span></span></a><span>© 2026 FORM. Technology with attention to detail.</span><span>Delivery · Warranty · Support</span></div>
    </footer>
    {toast && <div className="toast-container position-fixed bottom-0 end-0 p-3"><div className="toast show app-toast" role="status" aria-live="polite" aria-atomic="true"><div className="toast-body"><Icon name="check" /><span>{toast}</span></div></div></div>}
  </>;
}
