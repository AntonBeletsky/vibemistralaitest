import Icon from './Icon.jsx';
import { formatPrice } from '../utils.js';

export default function ProductCard({ product, isFavorite, inCart, onFavorite, onAdd }) {
  const badgeClass = product.badge === 'Sale' ? ' sale' : '';

  return <div className="col-sm-6 col-xl-4 product-column">
    <article className="product-card">
      <div className="product-media">
        <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
        {product.badge && <span className={`product-badge${badgeClass}`}>{product.badge}</span>}
        <button className={`favorite-button${isFavorite ? ' active' : ''}`} type="button" onClick={() => onFavorite(product.id)} aria-label={isFavorite ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`} aria-pressed={isFavorite}><Icon name="heart" /></button>
      </div>
      <div className="product-body">
        <div className="product-meta"><span className="product-category">{product.category}</span><span className="product-rating"><Icon name="star" />{product.rating} <span>({product.reviews})</span></span></div>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-price"><span className="price-current">{formatPrice(product.price)}</span>{product.oldPrice && <span className="price-old">{formatPrice(product.oldPrice)}</span>}</div>
        <button className={`btn-brand add-button${inCart ? ' added' : ''}`} type="button" onClick={() => onAdd(product)} aria-pressed={inCart}><Icon name={inCart ? 'check' : 'cart'} />{inCart ? 'Added' : 'Add to cart'}</button>
      </div>
    </article>
  </div>;
}
