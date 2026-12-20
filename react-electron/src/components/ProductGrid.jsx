import Icon from './Icon.jsx';
import ProductCard from './ProductCard.jsx';

export default function ProductGrid({ products, total, page, totalPages, onPageChange, view, favorites, cart, onFavorite, onAdd, onReset }) {
  return <>
    <div className={`row g-4${view === 'list' ? ' list-view' : ''}${total === 0 ? ' d-none' : ''}`} id="productGrid">
      {products.map(product => <ProductCard key={product.id} product={product} isFavorite={favorites.includes(product.id)} inCart={cart.includes(product.id)} onFavorite={onFavorite} onAdd={onAdd} />)}
    </div>
    {total === 0 && <div className="empty-state" id="emptyState"><Icon name="search" /><h3>Nothing found</h3><p>Try changing the filters or search.</p><button className="btn-outline-brand" type="button" onClick={onReset}>Reset filters</button></div>}
    {totalPages > 1 && <nav className="pagination-wrap" id="pagination" aria-label="Catalog pages"><ul className="pagination" id="paginationList">
      <li className={`page-item previous${page === 1 ? ' disabled' : ''}`}><button className="page-link" type="button" onClick={() => onPageChange(page - 1)} disabled={page === 1} aria-label="Previous page"><Icon name="arrow" /></button></li>
      {Array.from({ length: totalPages }, (_, index) => index + 1).map(pageNumber => <li key={pageNumber} className={`page-item${pageNumber === page ? ' active' : ''}`}><button className="page-link" type="button" onClick={() => onPageChange(pageNumber)} aria-label={`Page ${pageNumber}`} aria-current={pageNumber === page ? 'page' : undefined}>{pageNumber}</button></li>)}
      <li className={`page-item${page === totalPages ? ' disabled' : ''}`}><button className="page-link" type="button" onClick={() => onPageChange(page + 1)} disabled={page === totalPages} aria-label="Next page"><Icon name="arrow" /></button></li>
    </ul></nav>}
  </>;
}
