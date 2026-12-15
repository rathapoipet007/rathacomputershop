import { CATEGORIES } from '../data/products';
import ProductCard from './ProductCard';
import { SearchIcon } from './Icons';

export default function ProductsSection({
  products,
  activeCategory,
  query,
  onSelectCategory,
  onClearQuery,
  onResetFilters,
  onView,
}) {
  return (
    <section className="section products-section" id="products">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">ផលិតផលរបស់យើង</span>
          <h2 className="section-title">ផលិតផលពេញនិយម</h2>
          <p className="section-sub">
            ជ្រើសរើសផលិតផលដែលសមស្របនឹងតម្រូវការរបស់អ្នក ជាមួយតម្លៃសមរម្យ
            និងការធានាពេញលេញ។
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="តម្រងតាមប្រភេទ">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`chip ${activeCategory === category.id ? 'is-active' : ''}`}
              onClick={() => onSelectCategory(category.id)}
              aria-pressed={activeCategory === category.id}
            >
              {category.name}
            </button>
          ))}
        </div>

        {query && (
          <p className="search-note">
            លទ្ធផលស្វែងរកសម្រាប់ “{query}” — បានរកឃើញ {products.length} ផលិតផល
            <button type="button" className="link-btn" onClick={onClearQuery}>
              សម្អាត
            </button>
          </p>
        )}

        {products.length > 0 ? (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onView={onView} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state__icon" aria-hidden="true">
              <SearchIcon size={34} />
            </div>
            <h3>រកមិនឃើញផលិតផល</h3>
            <p>សូមសាកល្បងស្វែងរកពាក្យផ្សេង ឬជ្រើសរើសប្រភេទផ្សេង។</p>
            <button type="button" className="btn btn-primary" onClick={onResetFilters}>
              មើលផលិតផលទាំងអស់
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
