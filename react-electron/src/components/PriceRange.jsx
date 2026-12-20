import { formatPrice } from '../utils.js';

const maxPrice = 2000;

export default function PriceRange({ minPrice, maxPrice: selectedMax, onChange }) {
  const left = minPrice / maxPrice * 100;
  const right = 100 - selectedMax / maxPrice * 100;

  return <div className="filter-group">
    <span className="filter-label">Price, €</span>
    <div className="price-values">
      <output className="price-value" htmlFor="priceMin">{formatPrice(minPrice)}</output>
      <span className="price-separator">—</span>
      <output className="price-value" htmlFor="priceMax">{formatPrice(selectedMax)}</output>
    </div>
    <div className="dual-range" id="priceRange">
      <div className="range-track"><div className="range-fill" style={{ left: `${left}%`, right: `${right}%` }} /></div>
      <input type="range" id="priceMin" min="0" max={maxPrice} step="10" value={minPrice} onChange={event => onChange({ minPrice: Math.min(Number(event.target.value), selectedMax) })} aria-label="Minimum price" aria-valuetext={formatPrice(minPrice)} />
      <input type="range" id="priceMax" min="0" max={maxPrice} step="10" value={selectedMax} onChange={event => onChange({ maxPrice: Math.max(Number(event.target.value), minPrice) })} aria-label="Maximum price" aria-valuetext={formatPrice(selectedMax)} />
    </div>
    <div className="range-limits"><span>€0</span><span>€2,000</span></div>
  </div>;
}
