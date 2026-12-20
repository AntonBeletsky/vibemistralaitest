import Icon from './Icon.jsx';
import PriceRange from './PriceRange.jsx';
import { brands, categories, products } from '../data/products.js';

export default function FilterSidebar({ filters, onChange, onReset, onApply, open, onToggle }) {
  const toggleBrand = brand => {
    const nextBrands = filters.brands.includes(brand)
      ? filters.brands.filter(item => item !== brand)
      : [...filters.brands, brand];
    onChange({ brands: nextBrands });
  };

  return <aside className="col-lg-3">
    <button className="btn-outline-brand w-100 mb-3 d-lg-none" type="button" onClick={onToggle} aria-expanded={open} aria-controls="filtersPanel"><Icon name="sliders" />Filters</button>
    <div className={`${open ? 'd-block' : 'd-none'} d-lg-block`} id="filtersPanel">
      <form className="filter-card" onSubmit={event => { event.preventDefault(); onApply(); }}>
        <div className="filter-heading"><h2>Filters</h2><button className="text-button" type="button" onClick={onReset}>Reset</button></div>
        <div className="filter-group">
          <span className="filter-label">Category</span>
          <div className="filter-chips">
            {categories.map(category => <button key={category} className={`filter-chip${filters.category === category ? ' active' : ''}`} type="button" onClick={() => onChange({ category })}>{category} <span className="chip-count">{category === 'All' ? products.length : products.filter(product => product.category === category).length}</span></button>)}
          </div>
        </div>
        <PriceRange minPrice={filters.minPrice} maxPrice={filters.maxPrice} onChange={onChange} />
        <div className="filter-group">
          <span className="filter-label">Brand</span>
          {brands.map(brand => <div className="check-row" key={brand}>
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id={`brand-${brand}`} checked={filters.brands.includes(brand)} onChange={() => toggleBrand(brand)} />
              <label className="form-check-label" htmlFor={`brand-${brand}`}>{brand}</label>
            </div>
            <span className="check-count">{products.filter(product => product.brand === brand).length}</span>
          </div>)}
        </div>
        <div className="filter-group">
          <span className="filter-label">Rating</span>
          <div className="rating-options">
            {[0, 4.5, 4.8].map(rating => <button key={rating} className={`rating-button${filters.rating === rating ? ' active' : ''}`} type="button" onClick={() => onChange({ rating })}>{rating === 0 ? 'All' : <><span>★</span> {rating}+</>}</button>)}
          </div>
        </div>
        <div className="filter-group">
          <div className="check-row"><div className="form-check form-switch"><input className="form-check-input" type="checkbox" id="availableOnly" checked={filters.availableOnly} onChange={event => onChange({ availableOnly: event.target.checked })} /><label className="form-check-label" htmlFor="availableOnly">In stock only</label></div></div>
        </div>
        <div className="filter-actions"><button className="btn-brand" type="submit">Show products<Icon name="arrow" /></button></div>
      </form>
    </div>
  </aside>;
}
